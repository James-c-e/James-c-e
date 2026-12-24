---
permalink: /journal/building-the-intial-network.html
reading_order: 2
published_on: "2026-12-11"
title: "Building the initial network"
summary: "How I separated everyday traffic from server management and prepared the network for Talos."
tags:
  - Project Plutarch
  - Networking
---

## Where to put the servers

I wanted to be able to work on the servers without disturbing the devices I use every day. I also wanted to control which devices could reach the management interfaces. Those interfaces can change how a machine runs, so I wanted to give them particular attention.

I used virtual local area networks, or VLANs, to divide a shared physical network into separate groups. I kept everyday devices on their existing network and set up separate networks for infrastructure and management.

## What the switch needs to know

A managed switch gave me control over where traffic goes when it arrives on a port. The connection back to the router carries traffic for several networks. The switch adds a tag to identify the network each frame belongs to.

A machine starting up over the network may send traffic without a tag. In that case the switch needs to know which network to use. I set the default VLAN for each server port so the machine could reach the right address service as soon as it powered on.

The trade-off is that moving a cable to another port can change which network the machine joins. That makes the port assignment one of the first things I check when a machine fails to get an address.

## Deciding what can cross between networks

I grouped networks by purpose in the router’s firewall. That lets me describe a rule in terms of management or infrastructure without having to repeat it for every network.

During the initial build I allowed broader access between internal groups while I worked out which connections the services needed. That made troubleshooting easier, at the cost of giving devices more access than I’d want in the long term. The next step for the firewall is to narrow those rules as I confirm what each service uses.

## Preparing for network boot

I used the existing DHCP service to give the servers their addresses and tell them where to find a boot file. If the boot server sits on another network, the route and firewall rules need to let the machine reach it before any operating system is running.

With that in place I could try [booting Talos over the network](using-pxe-with-talos.html).
