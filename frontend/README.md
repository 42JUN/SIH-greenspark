# Heliospark Dashboard

Heliospark is a modern, responsive web application designed for monitoring solar energy generation. It provides operators with a clean and intuitive dashboard to view real-time analytics, including power output, voltage, current, and other key metrics.

## Features

-   **Authentication**: A simple login page for operators.
-   **Landing Page**: A welcoming landing page after login.
-   **Analytics Dashboard**: A detailed view of energy generation metrics with:
    -   Real-time data cards for key metrics (Current, Voltage, Power, etc.).
    -   An interactive chart showing power generation over the last 24 hours.
-   **Responsive Design**: A user interface that works seamlessly across different screen sizes.

## Tech Stack & Dependencies to install

This project is built with a modern frontend stack. Here are the core dependencies you'll need to install:

-   [React](https://reactjs.org/): A JavaScript library for building user interfaces.
-   [React Router](https://reactrouter.com/): For declarative routing in the application.
-   [Tailwind CSS](https://tailwindcss.com/): A utility-first CSS framework for rapid UI development.
-   [Recharts](https://recharts.org/): A composable charting library built on React components.
-   [Lucide React](https://lucide.dev/): A beautiful and consistent icon toolkit.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v16 or newer is recommended)
*   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository**

    First, clone the repository to your local machine.

    ```bash
    git clone https://github.com/your-username/heliospark-dashboard.git
    ```

2.  **Navigate to the project directory**

    ```bash
    cd heliospark-dashboard
    ```

3.  **Install dependencies**

    Install all the required packages using npm or yarn.

    Using npm:
    ```bash
    npm install
    ```

    Or using yarn:
    ```bash
    yarn install
    ```

### Running the Application

Once the dependencies are installed, you can start the development server.

Using npm:
```bash
npm start
```

The application will automatically open in your default web browser at [http://localhost:3000](http://localhost:3000).

**Login Credentials:**
Since this is a demo application, you can use the following hardcoded credentials on the login page:
-   **Email**: `operator@heliospark.com`
-   **Password**: `password`