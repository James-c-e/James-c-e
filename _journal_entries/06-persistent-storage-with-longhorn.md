---
permalink: /journal/persistent-storage-with-longhorn.html
reading_order: 6
published_on: "2026-12-24"
written_on: "2026-12-24"
title: "Persistent storage with Longhorn"
summary: "How I moved a volume between machines and checked where Longhorn kept its copies."
tags:
  - Project Plutarch
  - Longhorn
  - Kubernetes
  - Storage
---

## What happens to a file when a pod goes away?

The web page I used to test Cilium was easy to replace. Each pod created a fresh copy when it started. That worked for a test page, but I wanted to know what would happen to a document or a database when Kubernetes replaced the pod that wrote it.

I chose Longhorn because it can use storage on the machines that already run the cluster. That saves me from setting up a separate storage server. It also means the operating system and the applications compete for space on the same drives.

## Asking Kubernetes for storage

I checked that Talos had the tools it needed to connect to Longhorn volumes, then installed Longhorn with Helm. Its storage driver lets an application ask Kubernetes for a volume using a persistent volume claim, usually shortened to PVC.

I set Longhorn to keep three copies of each volume on separate machines. That gives me some protection against a disk failure, but it also means a full volume can use roughly three times its size in disk space. I left a margin of free space for the operating system.

## Following a file from one machine to another

I asked Kubernetes for a volume, mounted it in a pod and wrote a short line of text to a file. Then I deleted the pod and started another one on a different machine with the same claim.

There was a pause while Kubernetes waited for the volume to detach from the first machine. Once it attached to the second, the new pod read back the line I had written. The pause was useful to see. An application that needs to move to another machine may have to wait for its storage before it can start again.

## Choosing where the copies live

I wanted to leave smaller drives free for the operating system. I tagged the machines with larger drives in Longhorn and created a StorageClass that selects that tag. I made it the default so applications could request storage without knowing anything about the hardware. I also disabled replica scheduling on the machine with the smaller drive.

I created another claim without specifying a class and checked where Longhorn had placed the copies. Each one landed on a different eligible machine. A pod can still use the volume from elsewhere in the cluster.

## What I still need to test

The file survived the move between machines. I still need to test what happens if I lose the cluster. Replicas can help when a disk fails, but a deletion can affect every copy. I want to take a backup outside the cluster and prove I can restore a file from it.
