import http.server
import socketserver
import urllib.request
import urllib.error
import urllib.parse
import os
import sys

# Configuration
PORT = 8000
API_URL = "http://localhost:5173"

class HackHubRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Parse path to handle query parameters and routing
        parsed_url = urllib.parse.urlparse(self.path)
        clean_path = parsed_url.path
        
        # Proxy API requests to Node.js backend
        if clean_path.startswith("/api/"):
            self.proxy_request("GET")
            return

        # Redirect root to index.html in HTML Files
        if clean_path == "/":
            self.path = "/HTML Files/index.html"
        # Handle static files in 'HTML Files' directory if not found in root
        elif not os.path.exists(clean_path.lstrip("/")) and not os.path.exists(clean_path.lstrip("\\")):
             # Try finding in HTML Files
             potential_path = f"HTML Files{clean_path}"
             if os.path.exists(potential_path):
                 self.path = f"/{potential_path}"
                 if parsed_url.query:
                     self.path += f"?{parsed_url.query}"

        # Serve static files
        super().do_GET()

    def do_POST(self):
        if self.path.startswith("/api/"):
            self.proxy_request("POST")
        else:
            self.send_error(405, "Method Not Allowed")

    def do_PUT(self):
        if self.path.startswith("/api/"):
            self.proxy_request("PUT")
        else:
            self.send_error(405, "Method Not Allowed")

    def do_DELETE(self):
        if self.path.startswith("/api/"):
            self.proxy_request("DELETE")
        else:
            self.send_error(405, "Method Not Allowed")

    def proxy_request(self, method):
        url = f"{API_URL}{self.path}"
        try:
            # Filter headers to avoid Host conflicts
            headers = {k: v for k, v in self.headers.items() if k.lower() != 'host'}
            
            data = None
            if method in ["POST", "PUT", "PATCH"]:
                content_length = int(self.headers.get('Content-Length', 0))
                if content_length > 0:
                    data = self.rfile.read(content_length)

            req = urllib.request.Request(url, data=data, headers=headers, method=method)
            
            try:
                with urllib.request.urlopen(req) as response:
                    self.send_response(response.status)
                    for k, v in response.headers.items():
                        self.send_header(k, v)
                    self.end_headers()
                    self.wfile.write(response.read())
            except urllib.error.HTTPError as e:
                self.send_response(e.code)
                self.end_headers()
                self.wfile.write(e.read())
                
        except Exception as e:
            self.send_error(500, str(e))

if __name__ == "__main__":
    # Ensure we serve from the script's directory
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Allow address reuse to avoid 'Address already in use' errors on restart
    socketserver.TCPServer.allow_reuse_address = True
    
    print(f"Starting Hack Hub Web Server at http://localhost:{PORT}")
    print(f"Proxying API requests to {API_URL}")
    print("Press Ctrl+C to stop.")
    
    with socketserver.TCPServer(("", PORT), HackHubRequestHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")