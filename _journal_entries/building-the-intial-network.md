---
title: "Building the initial network"
summary: "How I set up VLANs on the UDR7 for Project Plutarch's private cloud and prepared the Talos network for PXE boot."
tags:
  - Project Plutarch
  - Networking
---

## Introduction

In the first entry I laid out what I wanted from the network: VLANs, firewall control and a VPN. I used the UniFi Dream Router 7 (UDR7) as the gateway and a TP-Link TL-SG1016DE managed switch for the wired connections. My first job was to give the servers their own networks and give myself a way to reach their management interfaces.

## Objectives

- Keep everyday devices on the existing home network.
- Give the Talos nodes, Proxmox nodes and GPU server separate VLANs.
- Put admin PCs, server iDRAC interfaces and switch management on their own networks.
- Prepare the Talos nodes to boot over the network.

## VLANs on the UDR7

I kept the existing home network on VLAN 1 and created six more networks on the UDR7. The infrastructure networks each got a /24. The switch management network got a /30, with room for two usable addresses: one for the gateway and one for the switch.

| Network | VLAN | Subnet | Firewall zone |
| --- | ---: | --- | --- |
| Default | 1 | `192.168.0.0/24` | Internal |
| Talos Cluster Nodes | 10 | `10.0.0.0/24` | Infrastructure |
| Proxmox Cluster Nodes | 11 | `10.0.1.0/24` | Infrastructure |
| GPU Server | 12 | `10.0.2.0/24` | Infrastructure |
| Server iDRAC | 100 | `10.100.0.0/24` | Management |
| Admin PCs | 101 | `10.101.0.0/24` | Management |
| Switch MGMT Interface | 102 | `10.102.0.0/30` | Management |

I left the everyday Wi-Fi on the native network and mapped a separate admin Wi-Fi network to VLAN 101. That gave me a way to put my PC on the admin network over Wi-Fi.

## Firewall zones

I grouped Talos, Proxmox and the GPU server in the Infrastructure zone. I grouped the admin PCs, iDRAC interfaces and switch management in the Management zone. The Default network stayed in Internal, and the Break Glass Access connection was assigned to the VPN zone. The zones let me refer to the infrastructure and management networks as groups when writing firewall rules.

### Firewall policy during the build

For this early build, I'm allowing traffic between most of the internal zones while I bring up the infrastructure and work out which connections the services need. As more services come online, I'll introduce microsegmentation in stages, replacing the broad rules with narrower ones that allow the traffic each service needs.

## The managed switch

I enabled 802.1Q VLANs on the TP-Link TL-SG1016DE. Port 1 is the uplink in this layout. It carries Talos and GPU traffic tagged, with the default VLAN untagged. The GPU server uses port 2, and ports 13–16 are set up for the Talos nodes.

| Switch ports | Role | Tagged VLANs | Untagged VLANs | PVID |
| --- | --- | --- | --- | --- |
| 1 | Uplink | 10, 12 | 1 | 1 |
| 2 | GPU server | — | 1, 12 | 12 |
| 3–12 | Default network | — | 1 | 1 |
| 13–16 | Talos nodes | — | 1, 10 | 10 |

The PVID determines which VLAN receives untagged traffic coming into a port. Untagged traffic from the GPU server enters VLAN 12, and untagged traffic from the Talos nodes enters VLAN 10. VLAN 1 remains an untagged member on all 16 ports.

The UDR7 defines VLAN 102 for switch management. At this stage, the switch's 802.1Q membership table shows VLANs 1, 10 and 12.

## DHCP and network boot for Talos

The UDR7 runs DHCP for the Talos VLAN. I set the pool to `10.0.0.20`–`10.0.0.40` with a 24-hour lease. I left the gateway and DNS settings on automatic and enabled ping conflict detection and internet access.

I also enabled Network Boot on the Talos network and set the boot server to `10.101.0.63` and the boot filename to `snp.efi`. That places the boot server on the Admin PCs VLAN while the nodes boot from the Talos VLAN. The nodes need to be able to reach that address across the two networks. I'll cover the boot server and what the nodes load in the next entry, Using PXE with Talos.
