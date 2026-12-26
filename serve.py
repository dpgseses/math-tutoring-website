"""Optional private, loopback-only tutor server. No pip packages needed."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
HOST='127.0.0.1:8765'
PAGE=Path(__file__).with_name('MathCove.html')
class Handler(BaseHTTPRequestHandler):
    def send(self,content,mime):
        self.send_response(200)
        self.send_header('Content-Type',mime+'; charset=utf-8')
        self.send_header('Content-Length',str(len(content)))
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(content)
    def do_GET(self):
        if self.headers.get('Host')!=HOST or self.path!='/':
            return self.send_error(404)
        self.send(PAGE.read_bytes(),'text/html')
if __name__=='__main__':
    print('Visit http://'+HOST+'/')
    ThreadingHTTPServer(('127.0.0.1',8765),Handler).serve_forever()
