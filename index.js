require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubdata = {
  "login": "prasoon35",
  "id": 180327446,
  "node_id": "U_kgDOCr-UFg",
  "avatar_url": "https://avatars.githubusercontent.com/u/180327446?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/prasoon35",
  "html_url": "https://github.com/prasoon35",
  "followers_url": "https://api.github.com/users/prasoon35/followers",
  "following_url": "https://api.github.com/users/prasoon35/following{/other_user}",
  "gists_url": "https://api.github.com/users/prasoon35/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/prasoon35/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/prasoon35/subscriptions",
  "organizations_url": "https://api.github.com/users/prasoon35/orgs",
  "repos_url": "https://api.github.com/users/prasoon35/repos",
  "events_url": "https://api.github.com/users/prasoon35/events{/privacy}",
  "received_events_url": "https://api.github.com/users/prasoon35/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "prasooon",
  "company": null,
  "blog": "",
  "location": "Jaipur",
  "email": null,
  "hireable": null,
  "bio": "Undergrad at Malaviya National Institute of Technology ",
  "twitter_username": null,
  "public_repos": 15,
  "public_gists": 0,
  "followers": 2,
  "following": 2,
  "created_at": "2024-09-03T17:25:09Z",
  "updated_at": "2026-11-21T15:48:27Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('wexlerdotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1>know saul goodman?</h1>')
})

app.get('/github', (req, res) => {
    res.json(githubdata)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})