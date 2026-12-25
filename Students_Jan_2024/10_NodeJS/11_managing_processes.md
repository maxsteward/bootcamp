[Back to Goals](./00_goals.md)

## Managing Node.js Processes

In Node.js, you can manage processes using various bash commands.

#### 1. EADDRINUSE

If you encounter the error `Error: listen EADDRINUSE` when trying to run a Node.js project, it indicates that the port your application is attempting to bind to, is already in use by another process. 

To resolve this issue, you'll need to identify the conflicting process and terminate it. Below is a guide on how to do this, along with general information on killing processes and managing Node.js processes.

#### 2. Terminating Node.js Processes:

1. Finding Process IDs (PIDs):

    To kill a Node.js process, you first need to identify its Process ID (PID). Use the following command to list all running Node.js processes:

    ```bash
    ps aux | grep node
    ``` 

    This will display a list of processes, and you can identify your Node.js process based on the script's name or other identifying information.

    ```bash
    lsof -i :<port_number>
    ```

If you are running a server you can search for the PID with the command above.  Replace `<port_number>` with the port number your Node.js application is trying to use. This command will show you the details of the process using that port.

#### 3. Killing a Specific Node.js Process:

Once you have the PID, use the `kill` command to terminate the Node.js process:

```bash
kill -9 <PID>
``` 
The -9 flag sends a SIGKILL signal, allowing no opportunity for the process to clean up. You may use the -15 flag instead, which sends a SIGTERM signal, allowing the process to clean up before exiting. Remember to replace `<PID>` with the actual Process ID.

#### 4. Using `npm` Scripts

If your Node.js project is started using an `npm` script, you can manage it using `npm` commands.

-   To start a Node.js project:
    
    ```bash
    npm start
    ``` 
    
-   To stop a Node.js project (if your `package.json` has a stop script):
    
    ```bash
    npm stop
    ``` 
To setup package.json stop script, add the following to your package.json file:
 
```json
    "scripts": {
        "start": "node index.js",
        "stop": "pkill -f 'node index.js'"
    }
```

The `pkill` command is a command-line utility in Unix-like operating systems that sends a signal to processes. It's often used to stop processes. The command allows you to specify processes by name, which can be more convenient than finding a process's PID (Process ID) and using the `kill` command.

The `pkill -f 'node index.js'` command sends a SIGTERM signal to all processes with 'node index.js' in the command line. The `-f` option tells `pkill` to match the pattern against the entire command line of each process. This effectively stops the Node.js application started with `node index.js`.

Remember that using `pkill` can affect all matching processes, not just those started by your script. Be careful to use a pattern that matches only the processes you want to stop.

#### 5. Using `killall` for Node.js

Similar to `pkill`, `killall` can be used to kill processes by name:

```bash
killall -9 node
``` 

This forcefully terminates all Node.js processes. 

---
---