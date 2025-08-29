
Bun.serve({
    port:8000,
  fetch(req, server) {
    if(server.upgrade(req)){
        return
    }
    return new Response("Failed to upgrade",{
        status:500
    })
  }, 
  websocket: {
    message(ws, message) {
        console.log('Message received : ',message);        
        ws.send("Sending back "+message)
    }, // a message is received
    open(ws) {
        console.log('New client connected over WebSocket');
    }, 
    close(ws, code, message) {
        console.log('Client disconnected');
    }, 
    drain(ws) {}, // the socket is ready to receive more data
  },
});
