# Stack Overflow Question 77719833 — Answers

- Question ID: 77719833
- Question title: 401 (Unauthorized) when subscribing to private-channel in Pusher (Vue/Laravel)
- Question URL: https://stackoverflow.com/questions/77719833/401-unauthorized-when-subscribing-to-private-channel-in-pusher-vue-laravel
- Question author: Artur Müller Romanov
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77757504
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77719833/401-unauthorized-when-subscribing-to-private-channel-in-pusher-vue-laravel/77757504#77757504
- Question author: Artur Müller Romanov

### Answer Markdown

### Reflection on your Pusher JS code

If authentication is used to access API routes, the presence and transmission of the appropriate tokens will be required for any request that involves accessing the API routes.

```js
const pusher = new Pusher('your-public-key', {
  cluster: 'eu',
  forceTLS: true,
  authEndpoint: 'http://localhost:8000/api/pusher/auth',
  auth: {
    headers: {
      Authorization: "Bearer ${token}", // here | value of "token" can get from backend
    },
  }
})
```

- [Authorizing users](https://pusher.com/docs/channels/server_api/authorizing-users/) - Pusher Docs

### Solution with Laravel Echo

I used the Laravel Echo client package recommended by the documentation to establish broadcasting communication.

- [Client Side Installation (Pusher Channels)](https://laravel.com/docs/10.x/broadcasting#client-side-installation) - Laravel Docs
- [How to configure Pusher to Laravel](https://pusher.com/tutorials/typing-indicator-laravel/) - Pusher Docs
- [Laravel Echo Repository](https://github.com/laravel/echo) - GitHub


The Laravel Documentation also covers the authentication methods required for channel listening.

- [Laravel Echo Authorization Request](https://laravel.com/docs/10.x/broadcasting#defining-authorization-routes)

**Install the `laravel-echo` package as a development dependency** alongside the `pusher-js` package.

```
npm install --save-dev laravel-echo pusher-js
```

**Create the necessary `Echo` class on the client side** at the desired location for establishing the connection.

```js
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
 
window.Pusher = Pusher;
 
window.Echo = new Echo({
  broadcaster: 'pusher',
  key: import.meta.env.VITE_PUSHER_APP_KEY,
  cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
  forceTLS: true,
  
  // can use encrypted connection
  // encrypted: true,

  // if using Sanctum or another method for API authentication, the broadcast listener will need a valid Bearer Token, which must be passed in the header
  auth: {
    headers: {
      Authorization: `Bearer ${token}`, // here | value of "token" can get from backend
    },
  },

  // for specifying a custom endpoint, use:
  // authEndpoint: '/custom/endpoint/auth',
  
  // for entirely custom authentication, remember to pass the token in the headers
  // authorizer: (channel, options) => { ... }
});
```

After this, by invoking the global `window.Echo`, you can connect to the channels.

```js
const inquireChatSession = () => {
  axios
    .get(`/api/chat/${props.id}`)
    .then((res) => {
      state.chatSessionId = res.data.id
      state.messages = res.data.messages
      state.loadingSession = false

      const channel = window.Echo.private(`private-chat.${state.chatSessionId}`)

      channel.listen('App\\Events\\ChatMessageSent', (event) => {
        state.messages.push(event.chatMessage)
      })
    })
    .catch((error) => {
      state.errors = error.response.data.errors
      state.loadingSession = false
    })
}
```

I don't know your intentions, but I must point out that listening to the `channel` in your code will immediately cease once the `then()` function is executed. Therefore, it is advisable to define an external `channel` variable and write the channel listening into it when the `then()` branch is executed.

```js
let channel; // here

const inquireChatSession = () => {
  axios
    .get(`/api/chat/${props.id}`)
    .then((res) => {
      state.chatSessionId = res.data.id
      state.messages = res.data.messages
      state.loadingSession = false

      channel = window.Echo.private(`private-chat.${state.chatSessionId}`)

      channel.listen('App\\Events\\ChatMessageSent', (event) => {
        state.messages.push(event.chatMessage)
      })
    })
    .catch((error) => {
      state.errors = error.response.data.errors
      state.loadingSession = false
    })
}
```

### Extra

- [Information about WebSockets, Pusher, and Laravel Echo](https://stackoverflow.com/a/66570018/15167500) - Stackoverflow Answer
- [More information about Bearer Token](https://stackoverflow.com/a/25843058/15167500) - Stackoverflow Answer
- [How to get Bearer Token in Laravel?](https://stackoverflow.com/a/71740096/15167500) - Stackoverflow Answer (You can pass the token obtained in Laravel to the client in Vue using an axios get request before creating Echo.)

### Create channel in Laravel

It is advisable to define the event according to the documentation. Afterward, you can create an event on the defined channel anywhere in the application.

- [Create Laravel Event with PrivateChannel](https://laravel.com/docs/10.x/broadcasting#the-shouldbroadcast-interface) - Laravel Docs
- [Use Event with `event()` helper](https://laravel.com/docs/10.x/helpers#method-event) - Laravel Docs

**app/Events/ChatMessageSent.php**
```
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ChatMessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $chatMessage;

    public function __construct($chatMessage)
    {
        $this->chatMessage = $chatMessage;
    }

    public function broadcastOn()
    {
        return new PrivateChannel('private-chat.' . $this->chatMessage['chatSessionId']);
    }
}
```

**ChatController.php**
```
use App\Events\ChatMessageSent;

public function sendMessage(Request $request)
{
    event(new ChatMessageSent($chatMessage));

    return response()->json(['status' => 'Message sent']);
}
