---
published_on: "2026-12-29"
permalink: /journal/automating-certificates-with-cert-manager.html
reading_order: 9
written_on: "2026-12-26"
title: "Automating certificates with cert-manager"
summary: "Using cert-manager and Vault to issue and renew private application certificates."
tags:
  - Project Plutarch
  - Kubernetes
  - Certificates
---

## Certificates without repeated manual work

A private certificate authority lets applications use HTTPS without relying on
public names. Managing each certificate by hand becomes repetitive, though, and
it is easy to miss a renewal. I added cert-manager to request certificates and
renew them before they expire.

I connected it to the existing Vault certificate authority. The connection uses
short-lived Kubernetes service account credentials with permission to request a
limited set of certificates. This avoids putting a Vault administrator token into
the cluster for day-to-day certificate requests.

## Checking the result

I requested a certificate for the shared application gateway and checked a real
HTTPS request through it. Devices still need to trust the private root authority:
automation manages certificates, but does not distribute that trust for me.
The certificate protecting Vault itself remains separately managed. I also need\nto check that each application serves its new certificate after renewal.
