# Self-hosting PeerDropp on a VPS (Ubuntu 22.04/24.04)

1. Create a small VPS (Hetzner, DigitalOcean, Vultr, etc. at 1 GB RAM is plenty) and note its public IP.
2. At your domain registrar, set DNS records for peerdropp.site:
   - A     @     -> your server IPv4
   - A     www   -> your server IPv4
   (Remove the old Netlify records first. Lower the TTL beforehand if you can.)
3. On the server, open the firewall and install Caddy:
       sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable
       sudo apt update && sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
       curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
       curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
       sudo apt update && sudo apt install -y caddy
4. Upload the site files (from your computer):
       ssh user@SERVER_IP "sudo mkdir -p /var/www/peerdropp && sudo chown $USER /var/www/peerdropp"
       scp -r ./PeerDropp/* user@SERVER_IP:/var/www/peerdropp/
5. Copy the Caddyfile from this project to /etc/caddy/Caddyfile, then:
       sudo systemctl reload caddy
   Caddy fetches the HTTPS certificate on the first visit. DNS must already point at the server.
6. Visit https://peerdropp.site and check the headers at https://securityheaders.com.
7. Updating later: re-run the scp command from step 4.

The _headers and vercel.json files are not used when self-hosting; you can delete them.
The converter keeps running on Render. To host it yourself too, run the converter Docker image
(docker build -t peerdropp-converter ./converter) and put it behind Caddy, then change CONVERTER_URL in send.html.
