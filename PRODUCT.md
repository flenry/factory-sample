# factory-sample

## Goals

- G1: Load the product home page and confirm the deployed app responds.

## Acceptance checks

- G1: Open the home page and follow **Open health check**. The endpoint returns HTTP 200 with status `ok` and the deployed commit.

## Core journey

Open the home page → open the health check → confirm the response identifies the running release.

## First-release scope

The starter proves the home page and runtime health. Replace this brief and its test with the intended audience, goal, journey and first-release boundaries before launch.

## Reuse decisions

- Reused unchanged: the factory Next.js starter (no database), the copied UI module 0.4.2 with the "Sunday" theme, the hosted accessibility gate in the core journey, and the pinned factory CI workflow (the same CI image digest as Pitch in).
- Created: nothing. This sample needed only product configuration (its name, description and stack choice).
- It is checked by CI on pull requests and is not deployed.
