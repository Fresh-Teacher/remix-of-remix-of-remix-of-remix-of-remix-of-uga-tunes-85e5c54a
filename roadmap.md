# Import UgaTunes app
- [x] Inspect the GitHub source and preserve the target runtime.
- [x] Import app pages, music player, catalogs, and bundled artwork.
- [x] Run regression tests and check the preview.
- [x] Verify phone and desktop browsing, search, and real playback.
- [x] Record any remaining deployment checks.

External action: publishing and deployed-site verification remain unrequested.

# Catalog-loading error
- [x] Preserve preview access for same-origin server catalog requests.
- [x] Run regression tests and verify refreshed catalog and search pages on phone and desktop.

# Song navigation and listening controls
- [x] Make song thumbnails open their song pages.
- [x] Add play/pause and download icons to musician lists, editorial top 10, and quick picks.
- [x] Give Find your sound independent play/pause controls and linked collection pages.
- [x] Test the controls and verify phone and desktop flows.

# Share previews and page addresses
- [x] Serve absolute canonical and social page addresses instead of relative ones.
- [x] Show cover art on the UgaTunes 100 and collection share previews.
- [x] Test the metadata rules.
- [x] Serve the sitemap and crawler rules from the site's own live address.

# Sitemap and crawler rules
- [x] List every page that answers directly, plus chart, collection and artist pages.
- [x] Point the crawler rules at the sitemap on the site's own address.
- [x] Test the sitemap rules and verify both addresses on the preview.

# Music player modal clarity
- [x] Label Minimise and Close and replace More with the current playback speed.
- [x] Display actual buffered audio behind playback progress.
- [x] Run player tests and verify listening controls on phone and desktop.

# Minimised player placement
- [x] Move the icon-only minimised player opposite Back to Top and make the site logo circular.
- [x] Verify placement and restoring playback on phone and desktop.

# Queue playback
- [x] Reproduce and correct shuffle behavior and automatically advance at song end.
- [x] Show the actual Up Next song below the thumbnail.
- [x] Allow queue reordering without interrupting the current song.
- [x] Test playback rules and verify the phone and desktop player.

# Player artwork size and next song row
- [x] Move the next-song row below the player controls and grow the artwork to the largest size that fits.
- [x] Label the row "Next Song:" and slide the song name into it.
- [x] Verify the label, the slide-in, and that the row stays on screen on phone and desktop.

# Top bar navigation
- [x] Remove the sticky bottom navigation with its Home, Search, Artists and Discover icons.
- [x] Place the search box in the top navigation bar on phone as well as desktop.
- [x] Keep the three-line menu and its Home, Artists and Discover links.
- [x] Run the tests and verify the phone view.

# Site name and search icon
- [x] Show the site name "Fresh Music" in the top bar and the side menu.
- [x] Replace the always-open search box with a search icon that opens the full box for typing.
- [x] Test the top bar rules and verify the phone and desktop views.
- [x] "Fresh Music" replaces "UgaTunes" everywhere visitors can see.

# Brand name and logo
- [x] Use the uploaded tomato musical-note artwork as the top bar logo and browser tab icon.
- [x] Rename the site to Binyanyanyanya everywhere visitors can see it.
- [x] Test the top bar rules and verify the phone and desktop views.

# Logo background and tomato-red name
- [x] Drop the black tile behind the logo so the transparent artwork sits directly on the bar.
- [x] Render "Binyanyanyanya" in tomato red in the top navigation bar.
- [x] Verify phone and desktop headers.

# Capital name and tagline
- [x] Show the name in capital letters BINYANYANYANYA with "Tuliku, Kwetuli" beneath it.
- [x] Make both the name and the tagline open the home page when clicked.
- [x] Test the top bar rules and verify phone, desktop and the side menu.

# Expanded side navigation
- [x] Add clickable branding, search, primary links, genres/collections and site information.
- [x] Test drawer actions and verify the phone layout.
