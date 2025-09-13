let http = require("http");
const { json } = require("stream/consumers");

let todo = [
  {
    id: 1,
    challenge: "learn Http",
    startDate: "2025-02-03",
    status: "pending",
  },
  {
    id: 2,
    challenge: "learn Node.js",
    startDate: "2025-02-04",
    status: "pending",
  },
  {
    id: 3,
    challenge: "learn Express",
    startDate: "2025-02-05",
    status: "pending",
  },
  {
    id: 4,
    challenge: "learn MongoDB",
    startDate: "2025-02-06",
    status: "pending",
  },
];

let server = http.createServer((req, res) => {
  if (req.url === "/todo" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(todo));
  }
  else if (req.url.startsWith("/todo/") && req.method === "GET") {
    let parts = req.url.split("/");
      let id = parseInt(parts[parts.length - 1]);

  

    let item = todo.find((t) => t.id === id);

    if (item) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(item));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Todo not found" }));
    }
  }
  else if (req.url.startsWith("/todo/") && req.method === "DELETE") 
  {
      let parts = req.url.split("/");
      let id = parseInt(parts[parts.length - 1]);
      let index = todo.findIndex((todo) => todo.id == id)
      if (index !== -1)
      {
          todo.splice(index, 1);
           res.writeHead(200, { "Content-Type": "application/json" });

           res.end(JSON.stringify({ message: "Todo deleted" }));
           
      }
      
      else
      {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Todo not found" }));
      }
      
          
  }
  else if (req.url === "/todo" && req.method == 'POST') 
  {
      let body = ''
      req.on('data', chunk => body += chunk)
      req.on('end', () => {
          let data = JSON.parse(body)
          let newTodo = { id: todo.length + 1, ...data }
          let exist = todo.find(t => t.id === newTodo.id)
        
              
          todo.push(newTodo)
            res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify(newTodo));
      })

  }
  else if (req.url.startsWith('/todo/') && req.method === 'PUT')
  {
      
      let parts = req.url.split("/");
      let id = parseInt(parts[parts.length - 1]);
      let body = ''
      req.on('data', chunk => body += chunk)
      req.on('end', () => {
          let data = JSON.parse(body)
          let index = todo.findIndex(t => t.id === id)
          if (index === -1) {
              res.writeHead(404, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ message: "Todo not found" }));
          } else {
              todo[index] = { ...todo[index], ...data };
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify(todo[index]));
          }
          
      }
    )
      
      }
      
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
