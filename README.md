# Rock Paper Scissors Game

A customizable Rock Paper Scissors game built with React, TypeScript, and Tailwind CSS.

## Features

- Play Rock Paper Scissors against the computer.
- Customize moves: add, rename, delete, and reorder them.
- Support for any odd number of moves (minimum 3).
- Drag and drop move reordering.
- HMAC-SHA256 verification to ensure fair computer moves.
- Responsive design.

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- React Router
- Web Crypto API
- @dnd-kit

## Getting Started

Clone the repository:

```bash
git clone [repository-url]
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Fair Play Verification

The computer generates a random move and secret before the player makes a choice.

An HMAC-SHA256 hash is displayed as a commitment. After the player selects a move, the computer reveals its move and secret, allowing the player to verify the original commitment.

## Live Demo
