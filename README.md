# TRAVEL X VS Code Project

Separated for easy future editing.
- index.html: structure
- css/style.css: all CSS
- js/app.js: all website logic/features
- data/site-data.js: all destination/district/Marathi data
- assets/photos/: local destination images
- assets/logo/travel-x-logo.png: English TRAVEL X logo
- config/supabase-config.js: optional Supabase config

For a new location, add its image to assets/photos and add/update its record in data/site-data.js.


## Optional Supabase backend
The community destination submission feature supports Supabase PostgreSQL and Supabase Storage. Follow [SUPABASE-SETUP.md](SUPABASE-SETUP.md), run [supabase/setup.sql](supabase/setup.sql), and add the Project URL plus publishable/anon public key to `config/supabase-config.js`. Public submissions are saved as `pending` for manual approval. Never expose a service-role/secret key in frontend code.
