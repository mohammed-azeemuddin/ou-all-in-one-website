# Setting up the code judge (for C, C++ and Java on the website)

Python and JavaScript already run in the student's browser, with no server. C, C++ and Java need a
**judge server**. We use [Judge0](https://github.com/judge0/judge0) (free, open source, MIT licence),
run on our own small server. The website talks to it through `netlify/functions/judge.mjs`.

Until `JUDGE_URL` is set in Netlify, the editor shows C, C++ and Java as "soon" and everything else works.

## 1. Create the server (about 20 minutes)

1. DigitalOcean → Create → Droplet → **Bangalore (BLR1)**, Ubuntu 22.04, **Basic, 2 vCPU, 4 GB RAM** (about ₹2,500 a month with GST). For exam days use a bigger one (see below).
2. Add your SSH key. Note the server's IP address.
3. Point a name at it, e.g. `judge.ouallinone.com` → the IP (an A record in your domain's DNS).

## 2. Install Judge0 (on the server)

Judge0 needs Docker and **cgroup v1** (its sandbox, `isolate`, does not work with cgroup v2, which Ubuntu 22.04 uses by default):

```bash
sudo apt update && sudo apt install -y docker.io docker-compose-v2 wget unzip
# switch Ubuntu to cgroup v1, then reboot
sudo sed -i 's/^GRUB_CMDLINE_LINUX=""/GRUB_CMDLINE_LINUX="systemd.unified_cgroup_hierarchy=0"/' /etc/default/grub
sudo update-grub && sudo reboot
```

After the reboot:

```bash
wget https://github.com/judge0/judge0/releases/download/v1.13.1/judge0-v1.13.1.zip
unzip judge0-v1.13.1.zip && cd judge0-v1.13.1
```

Edit `judge0.conf`:

```
AUTHN_HEADER=X-Auth-Token
AUTHN_TOKEN=<a long random password>        # keep it; it goes into Netlify as JUDGE_TOKEN
REDIS_PASSWORD=<another random password>
POSTGRES_PASSWORD=<another random password>
MAX_QUEUE_SIZE=300
```

Then:

```bash
sudo docker compose up -d db redis && sleep 10 && sudo docker compose up -d
curl localhost:2358/languages | head      # should list the languages
```

## 3. HTTPS and a limit per student (Caddy or nginx in front)

Browsers need HTTPS. With [Caddy](https://caddyserver.com) (free certificates automatically), a `Caddyfile`:

```
judge.ouallinone.com {
    reverse_proxy localhost:2358
}
```

To stop one person using all the capacity, limit runs per student. The website passes each student's
address in the `X-Client-IP` header, so with nginx:

```
limit_req_zone $http_x_client_ip zone=perstudent:10m rate=30r/m;
server {
    ...
    location /submissions/batch { limit_req zone=perstudent burst=20 nodelay; proxy_pass http://localhost:2358; }
}
```

Close the firewall to everything except ports 80, 443 and SSH (DigitalOcean → Networking → Firewalls).

## 4. Tell the website where it is

Netlify → Site configuration → Environment variables:

| Name | Value |
|---|---|
| `JUDGE_URL` | `https://judge.ouallinone.com` |
| `JUDGE_TOKEN` | the `AUTHN_TOKEN` you chose |

Redeploy. The editor then runs every language on the server (Python and JavaScript fall back to the browser if the server is down).

## 5. Check it

Open any coding problem, choose C++, paste a solution and press **Submit**. The footer under the editor
should say "Code runs on our judge server."

## Costs and sizing

| Use | Server | Cost |
|---|---|---|
| Website practice, always on | Basic 2 vCPU / 4 GB | about ₹2,500 a month |
| An exam day (300 students) | CPU-Optimized 8 vCPU / 16 GB, started that morning from a saved copy | about ₹26 an hour, about ₹260 a day |

Judge0 runs one test per worker; set `COUNT_WORKERS` in `judge0.conf` to about the number of CPU cores.

## Testing on this computer without a server

```bash
node scripts/local-judge.mjs                         # a stand-in judge using this computer's compilers
JUDGE_URL=http://localhost:2358 node scripts/dev-api.mjs   # the website's /api on port 8888
npm run build && npm run preview                     # the site on 4173, /api forwarded to 8888
```

The stand-in has **no sandbox**. Never put it on the internet.
