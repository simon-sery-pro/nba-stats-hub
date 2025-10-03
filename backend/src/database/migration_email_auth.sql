-- Migration pour ajouter l'authentification par email/password

-- Modifier la table users pour supporter l'authentification email/password
ALTER TABLE users
  ALTER COLUMN oauth_provider DROP NOT NULL,
  ALTER COLUMN oauth_id DROP NOT NULL,
  ADD COLUMN password_hash VARCHAR(255),
  ADD COLUMN auth_type VARCHAR(20) DEFAULT 'oauth' CHECK (auth_type IN ('oauth', 'email')),
  ADD COLUMN email_verified BOOLEAN DEFAULT false,
  ADD COLUMN verification_token VARCHAR(255),
  DROP CONSTRAINT users_oauth_provider_oauth_id_key;

-- Rendre oauth_provider et oauth_id unique seulement quand ils ne sont pas NULL
CREATE UNIQUE INDEX users_oauth_unique
ON users(oauth_provider, oauth_id)
WHERE oauth_provider IS NOT NULL AND oauth_id IS NOT NULL;

-- Créer un index sur l'email
CREATE INDEX IF NOT EXISTS idx_users_email_verified ON users(email, email_verified);
