# URL Shortener Application

This project is a URL shortening service that allows users to shorten long URLs and track their usage statistics. It consists of a client-side application built with React and a server-side application built with Node.js and Express.

## Features

- Shorten up to 5 URLs concurrently.
- Input fields for original URL, optional validity period, and preferred shortcode.
- Client-side validation for URL format and validity period.
- Display of shortened URLs along with their expiry dates.
- Statistics page showing click counts and detailed click data.

## Project Structure

```
url-shortener-app
├── client
│   ├── src
│   │   ├── index.tsx
│   │   ├── App.tsx
│   │   ├── pages
│   │   │   ├── ShortenerPage.tsx
│   │   │   └── StatisticsPage.tsx
│   │   ├── components
│   │   │   ├── URLInputRow.tsx
│   │   │   ├── ShortenResults.tsx
│   │   │   └── StatsList.tsx
│   │   ├── services
│   │   │   └── api.ts
│   │   ├── hooks
│   │   │   └── useValidation.ts
│   │   ├── utils
│   │   │   └── format.ts
│   │   └── styles
│   │       └── globals.css
│   ├── package.json
│   └── tsconfig.json
├── server
│   ├── src
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── controllers
│   │   │   └── urlController.ts
│   │   ├── routes
│   │   │   └── urlRoutes.ts
│   │   ├── services
│   │   │   ├── shortenerService.ts
│   │   │   └── statsService.ts
│   │   ├── models
│   │   │   └── urlModel.ts
│   │   ├── db
│   │   │   └── index.ts
│   │   └── middleware
│   │       └── validation.ts
│   ├── package.json
│   └── tsconfig.json
├── shared
│   └── types
│       └── index.ts
├── tests
│   ├── client
│   │   └── ShortenerPage.test.tsx
│   └── server
│       └── urlController.test.ts
├── .env.example
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn
- Docker (optional, for containerized setup)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd url-shortener-app
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd server
   npm install
   ```

### Running the Application

- To start the client application:
  ```
  cd client
  npm start
  ```

- To start the server application:
  ```
  cd server
  npm start
  ```

### Usage

- Navigate to the client application in your browser to access the URL Shortener Page.
- Enter the URLs you want to shorten and view the results.
- Access the Statistics Page to view analytics for your shortened URLs.

## License

This project is licensed under the MIT License. See the LICENSE file for details.