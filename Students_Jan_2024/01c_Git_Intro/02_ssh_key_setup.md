<a name="top"></a>

## AUSTIN COMMUNITY COLLEGE
### Web Software Bootcamp

[Back to Goals](./00_goals.md)

<hr>


# SSH Key Setup<a name="ssh"></a>

## What is SSH?

SSH, or Secure Shell, is a network protocol that provides a secure way to access a remote computer on the internet.

By the way, what is a "protocol"? It is a method, or process or a set of rules that define how a certain transaction would be conducted. For example, the http in your browser is a protocol. It defines how a client (i.e. the browser) will communicate with a web server (e.g. google.com).

Similarly, SSH is a protocol that which provides strong password authentication and public key authentication, as well as encrypted data communications between two computers connected over the internet.

Here's a basic example of how you might use SSH:

`ssh username@computername`

In this command, username is your username on the remote system and computername is the domain name or IP address of the remote system. When you run this command, SSH will connect to the remote system and prompt you for your password. Once you enter your password, you'll be logged in to the remote system and can run commands on it.

An SSH client is a software that uses the Secure Shell protocol to connect to a remote computer. The most common SSH client is probably the OpenSSH client. Other popular SSH clients include Putty (Windows), and Terminal (Mac).

## What is a SSH Key?

SSH keys are a pair of cryptographic keys that can be used to authenticate to an SSH server as an alternative to password-based logins.  A key is a very long string of random characters that acts like a password.

A SSH key pair consists of two keys:

1. **Public Key**: As the name suggests, this key is public and can be safely shared with anyone. It is typically placed on the SSH server, and the server will use it to verify the identity of the user. It looks something like this:

   ```
   ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABgQCwpFmJ4quMDsIRNM8kA3cyKw+feUSFV7NSKqkJeTxocM9H7IdvWkjMzYMoFJxax8I6gcotFvZywL2Zj78W65l+CR1CzmYkjEnaucXloyQJqBa/ARn/LZ3Nz1KMdY9h2V7kImg6/Cz/IAyZ4zWrjqRF7uQ0Z2h6HDwNwBdwT00Pq7Sx4KIH2fQTRXrnpcwvJ7jHXQ6KONLfrKtRo41Jqs= piyu@piyushs-air.lan
   ```

2. **Private Key**: This key remains on the client machine. It is kept secret and should be protected with restricted access permissions. The private key is used to prove your identity to the server. It should never be copied to another computer or given to anyone (yeah, even your instructors ;-).

## Where are the keys stored?

The keys are stored in the user's home directory under the `.ssh` directory. By default, The private key is stored in the `id_rsa` file. The public key is stored in the `id_rsa.pub` file. You should create the default keys only once. If you create a new key pair with the same name, the old one will be overwritten.

### How does it work?

When a client attempts to authenticate using SSH keys, the server can test the client on whether they are in possession of the private key. If the client can prove that it owns the private key, then the system authenticates the client and grants access.

The main advantage of SSH keys over traditional password authentication is that they are almost impossible to guess with brute force because of the high degree of entropy (randomness) involved. As such, they are much more secure.

You can generate an SSH key pair in your local system using the `ssh-keygen` command:

```bash
ssh-keygen -C "your_email@example.com"
```

This command will generate a new SSH key, using the provided email as a label. An optional `-t` flag specifies the type of key to create (in this case RSA), and an optional `-b` flag specifies the key length in bits (e.g. 2048 or 4096 bits), and `-C` adds a comment field (usually used with the name of your ssh client computer) The comment at the end of the key helps you identify the key on the server, where you may have many keys that you have set up over time, used for connections from different computers.

## Why do we need it?

We would be using it later for accessing computers on the internet. 

At this moment this is the best way to access our files on **github.com**.  So let's get a jump on it and generate our keys.

## Generate a Key

1. Open up a new terminal inside Visual Studio Code
1. In the terminal type the following command: `cd ~`
1. Next command: `ssh-keygen -C "Your computer name"`
1. Hit enter
1. Hit enter again (No passphrase for now)

    Note: if you re-run this command your previous keys would be overwritten and you may lose access to remote servers. Hence, we are going to run this command once only.

Terminal should currently look like this after completing above steps:

```bash
    myuser@ip-172-26-1-160:~$ ssh-keygen
    Generating public/private rsa key pair.
    Enter file in which to save the key (/home/myuser/.ssh/id_rsa): 
    Enter passphrase (empty for no passphrase): 
    Your identification has been saved in /home/myuser/.ssh/id_rsa
    Your public key has been saved in /home/myuser/.ssh/id_rsa.pub
    The key fingerprint is:
    SHA256:Mc32/x8RvFZtbk6uGtajyJU91y2G8GEVWjY3TTgWj0M myuser@ip-172-26-1-160
    The key's randomart image is:
    +---[RSA 3072]----+
    |              E=+|
    |         o   ==*+|
    |        o + ..++=|
    |         + . . ++|
    |        S . +  ++|
    |           + B.=+|
    |            B O.*|
    |         . + + B.|
    |          o o.. +|
    +----[SHA256]-----+
    myuser@ip-172-26-1-160:~$
```
This creates both a private key (default name `id_rsa`) and a public key (default name `id_rsa.pub`).  Both of these are kept in the home directory under the `.ssh` directory.

## Print our key to terminal

Now that we have generated our key we need to print our key to the terminal

- In your terminal run the command: `cat ~/.ssh/id_rsa.pub`
- Highlight the entire key and right-click (this copies the key to clipboard)

<img src="./assets/ssh2.png">

## Adding key to GitHub

1. In your browser navigate to GitHub.com find your profile picture in the top right hand corner and click the down arrow

   <img src="./assets/ssh3.png" width="50%" style="border: 1px solid black;">

1. Find the settings option in the dropdown menu and click it

   <img src="./assets/ssh3a.png" width="50%" style="border: 1px solid black;">

2. From the settings page on the left hand panel find "SSH & GPG Keys"

   <img src="./assets/ssh4.png" width="40%" style="border: 1px solid black;">

3. Click the green button that says "New SSH key"

   <img src="./assets/ssh5.png" width="50%"  style="border: 1px solid black;">

4. Give it a title of "My first key" in the first input
5. Paste your key into the second input
6. Click "Add SSH key"

   <img src="./assets/ssh6.png" width="50%"  style="border: 1px solid black;">

### Now we are ready to use SSH to connect to GitHub

Please now go back to the `git clone <<repository url>>` and run it. It should work now. It may ask you to confirm the authenticity of the host. Type `yes` and hit enter.

---
---