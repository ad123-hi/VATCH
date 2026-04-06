# VATCH - Premium Bag Shop

A modern e-commerce application for a premium bag shop built with Node.js, Express, and MongoDB.

## Project Structure

```
VATCH/
├── config/        - Configuration files
├── controllers/   - Route controllers
├── models/        - MongoDB models
├── routes/        - API routes
├── utils/         - Utility functions
├── views/         - EJS templates
├── public/        - Static files
│   ├── stylesheets/  - CSS files
│   ├── images/       - Image assets
│   └── javascripts/   - Client-side JavaScript
├── app.js         - Express server
├── package.json   - Project dependencies
├── .env          - Environment variables
└── .gitignore    - Git ignore rules
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your configuration (already provided)

3. Start the development server:
```bash
npm run dev
```

4. Start the production server:
```bash
npm start
```

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB object modeling
- **multer** - File upload middleware
- **dotenv** - Environment variable management

## Development

For development with auto-reload, use:
```bash
npm run dev
```

## License

ISC
