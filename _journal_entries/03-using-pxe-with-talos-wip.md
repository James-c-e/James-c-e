---
permalink: /journal/using-pxe-with-talos.html
reading_order: 3
published_on: "2026-12-24"
written_on: "2026-12-10"
title: "Using PXE with Talos"
summary: "How I used Sidero Labs Booter to start Talos over the network and check the installation disk."
tags:
  - Project Plutarch
  - Networking
  - Talos Linux
---

## Why I chose network boot

I wanted to be able to bring up a new machine without preparing a USB drive for it. PXE lets the firmware request a boot file over the network before an operating system is installed. The trade-off is that the first boot now depends on the network and the boot server being available.

I used [Sidero Labs Booter](https://github.com/siderolabs/booter) and kept its configuration in Docker Compose. That gave me a way to start the service when I needed it. I already had a DHCP service handing out addresses, so I disabled Booter's DHCP proxy and let the existing service tell the machines where to find the boot file.

## Following the boot sequence

I selected the network adapter from the one-time boot menu and left the internal drive first in the regular boot order. Once Talos was installed, the machine could restart from disk without depending on the boot server.

The firmware downloaded `snp.efi` using TFTP. That started iPXE, which fetched a boot script over HTTP. The script directed the machine to Talos Image Factory for the files it needed to start Talos in memory.

There are two addresses worth checking here. The first is the boot server address supplied by DHCP. The second is the address Booter advertises for the script. A machine can successfully load iPXE and still fail to reach the script if the second address is wrong.

## What I check when a boot stalls

| What I see | Where I look first |
| --- | --- |
| The machine gets no address | The switch port assignment and DHCP leases |
| The machine gets an address but iPXE never starts | The boot filename and access to the TFTP server |
| The iPXE banner appears but Talos never loads | The advertised HTTP address, DNS and access to Image Factory |

## Checking the disk

The Talos dashboard appeared in maintenance mode. That gave me a chance to inspect the disks with `talosctl` before choosing where to install the operating system. I recorded the disk for each machine and used that information when [configuring Talos with Terraform](configuring-talos-with-terraform.html).
