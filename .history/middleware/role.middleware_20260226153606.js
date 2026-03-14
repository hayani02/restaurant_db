const allowed =
  (...roles) =>
  (req, res, next) =>
    
   file:///Users/hibahayani/Desktop/restaurant_db/middleware/role.middleware.js:4
    if (!roles.includes(req.user.role)) {
                                 ^

TypeError: Cannot read properties of undefined (reading 'role')
    at file:///Users/hibahayani/Desktop/restaurant_db/middleware/role.middleware.js:4:34
    at file:///Users/hibahayani/Desktop/restaurant_db/routes/orders.routes.js:13:19
    at ModuleJob.run (node:internal/modules/esm/module_job:377:25)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:691:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

Node.js v24.10.0
[nodemon] app crashed - waiting for file changes before starting...
    next();
  };

export default allowed;
