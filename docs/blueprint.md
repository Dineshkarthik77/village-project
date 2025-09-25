# **App Name**: CollabHub

## Core Features:

- User Authentication: Implement secure signup and login using Firebase Authentication, storing user profiles in Firestore.
- Project Creation (Admin): Admin dashboard component to create and manage projects, storing project data in Firestore.
- Real-Time Project Feed: Display projects in real-time using Firestore's `onSnapshot` listener, showcasing them in a card-based layout.
- User Query Submission: Allow users to submit queries with image uploads to Firebase Storage, storing query details in Firestore.
- Interactive Polls: Enable user-generated polls with real-time voting, managed in Firestore, ensuring each user votes only once.
- AI-Powered Project Matching: Utilize an AI tool to suggest projects to users based on their skills and interests, analyzing project descriptions and user profiles.

## Style Guidelines:

- Primary color: A deep teal (#008080) to convey trust and innovation, nodding to the collaboration theme.
- Background color: A light, desaturated teal (#E0F8F8) to provide a calming backdrop.
- Accent color: A vibrant cyan (#00FFFF) to highlight interactive elements and calls to action, contrasting effectively with the primary color.
- Font pairing: 'Space Grotesk' (sans-serif) for headlines and 'Inter' (sans-serif) for body text, providing a balance of modernity and readability.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clean, modern icons to represent project categories and user actions.
- Implement subtle animations for project updates and user interactions to enhance the user experience.