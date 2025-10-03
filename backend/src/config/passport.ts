import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import pool from './database';

// Serialize user for session
passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id: number, done) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    done(null, result.rows[0]);
  } catch (error) {
    done(error, null);
  }
});

// Google OAuth Strategy
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/auth/google/callback',
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user exists
          let result = await pool.query(
            'SELECT * FROM users WHERE oauth_provider = $1 AND oauth_id = $2',
            ['google', profile.id]
          );

          let user = result.rows[0];

          if (!user) {
            // Create new user
            const email = profile.emails?.[0]?.value || '';
            const name = profile.displayName || '';
            const avatar = profile.photos?.[0]?.value || '';

            result = await pool.query(
              `INSERT INTO users (email, name, avatar_url, oauth_provider, oauth_id)
               VALUES ($1, $2, $3, $4, $5)
               RETURNING *`,
              [email, name, avatar, 'google', profile.id]
            );
            user = result.rows[0];

            // Create default preferences
            await pool.query(
              `INSERT INTO user_preferences (user_id, favorite_teams, favorite_players)
               VALUES ($1, $2, $3)`,
              [user.id, [], []]
            );
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error, undefined);
        }
      }
    )
  );
}

// Facebook OAuth Strategy
if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: process.env.FACEBOOK_CALLBACK_URL || 'http://localhost:5000/auth/facebook/callback',
        profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user exists
          let result = await pool.query(
            'SELECT * FROM users WHERE oauth_provider = $1 AND oauth_id = $2',
            ['facebook', profile.id]
          );

          let user = result.rows[0];

          if (!user) {
            // Create new user
            const email = profile.emails?.[0]?.value || '';
            const name = `${profile.name?.givenName || ''} ${profile.name?.familyName || ''}`.trim();
            const avatar = profile.photos?.[0]?.value || '';

            result = await pool.query(
              `INSERT INTO users (email, name, avatar_url, oauth_provider, oauth_id)
               VALUES ($1, $2, $3, $4, $5)
               RETURNING *`,
              [email, name, avatar, 'facebook', profile.id]
            );
            user = result.rows[0];

            // Create default preferences
            await pool.query(
              `INSERT INTO user_preferences (user_id, favorite_teams, favorite_players)
               VALUES ($1, $2, $3)`,
              [user.id, [], []]
            );
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error, undefined);
        }
      }
    )
  );
}

export default passport;
