# UTM links

Use these exact links so GA4 attributes bookings to the right channel. The site stores the first UTM source of the visit and attaches it to `book_click` and `booking_confirmed` events.

| Placement | Link |
|---|---|
| Instagram bio | `https://iamjaestylez.com/new-clients/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| TikTok bio | `https://iamjaestylez.com/new-clients/?utm_source=tiktok&utm_medium=social&utm_campaign=bio` |
| Facebook page button | `https://iamjaestylez.com/new-clients/?utm_source=facebook&utm_medium=social&utm_campaign=page_button` |
| Instagram story (retwist reminder) | `https://iamjaestylez.com/retwist-calculator/?utm_source=instagram&utm_medium=social&utm_campaign=story_retwist` |
| Instagram story (loc quiz) | `https://iamjaestylez.com/loc-quiz/?utm_source=instagram&utm_medium=social&utm_campaign=story_quiz` |
| Google Business Profile website | `https://iamjaestylez.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_website` |
| Google Business Profile booking / appointment URL | `https://iamjaestylez.com/services/?utm_source=google&utm_medium=organic&utm_campaign=gbp_booking#book` |
| Google Business Profile posts | `https://iamjaestylez.com/{page}/?utm_source=google&utm_medium=organic&utm_campaign=gbp_post_{yyyymm}` |
| Reminder text / email | `https://iamjaestylez.com/services/?utm_source=reminder&utm_medium=sms&utm_campaign=rebook#book` |
| Review request text | `https://iamjaestylez.com/review` (no UTM, goes straight to Google) |

Rules: lowercase only, underscores not spaces, one `utm_campaign` per placement.
