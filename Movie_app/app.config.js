// app.config.js
export default {
  expo: {
    name: "myapp",
    slug: "myapp",
    extra: {
      MOVIE_API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
      APPWRITE_PROJECT_ID: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
      APPWRITE_DATABASE_ID: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
      APPWRITE_COLLECTION_ID: process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID,
    },
  },
};
