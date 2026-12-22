# Stack Overflow Question 76514752

- Question ID: 76514752
- Title: VueJS handling errors from api call on form component
- URL: https://stackoverflow.com/questions/76514752/vuejs-handling-errors-from-api-call-on-form-component
- Question author: nearprinciple
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a simple registration endpoint that I want to allow for a user to register in my vue app, I also want to display appropriate errors from my backend to the vue client.

The error JSON structure looks like this:
```
{
    "errors": {
        "Password": [
            "Password is required",
            "Minimum length of 8 characters is required"
        ],
        "UserName": [
            "Username is required",
            "Minimum length of 6 characters is required"
        ],
        "EmailAddress": [
            "Email Address is required",
            "Invalid Email Address"
        ],
        "ConfirmPassword": [
            "Confirm Password is required"
        ]
    }
}
```

I have a composable with a register function like this:

```


export default function useAuth() {

    let errors = ref({}) 

    const register = (request) => {

        errors = {}
        AuthService.register(request)
            .then(res => {
                console.log("res: "+ res)
            })
            .catch(err => {
                const errList = err.response.data.errors;
                errors = errList
                // Here i'm getting a reponse
                console.log(errors)

            })
    }
    return {
        register, errors
    }
}
```


I also have a form component which is just a simple form with v-models added:

```
<script>
// Imports..
export default {
  components: {},
  setup() {

    const { register, errors} = useAuth();

    const request = {
      userName: "",
      emailAddress: "",
      password: "",
      confirmPassword: "",
    };


    const handleSubmit = () => {
        register(request);
        // empty object
        console.log(errors)
      
    };

    return {
      errors,
      request,
      handleSubmit
      
    };
  },
};
</script>
```


In my Composable I am able to log out the error response like this

[Error response][1]



I try logging out my errors in my Form component but now I am just getting an empty object (I am using reactive to handle this error object in my composable)

[Empty object response from composable][2]


  [1]: https://i.sstatic.net/D8zyc.png
  [2]: https://i.sstatic.net/VdDyl.png
