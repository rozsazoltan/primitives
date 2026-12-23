# Stack Overflow Question 1241695

- Question ID: 1241695
- Title: default as first option in switch statement?
- URL: https://stackoverflow.com/questions/1241695/default-as-first-option-in-switch-statement
- Question author: Josh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've tested this and it works fine, but it looks... weird... to me. Should I be concerned that this is nonstandard form which will be dropped in a future version of PHP, or that it may stop working? I've always had a default case as the final case, never as the first case...

    switch($kind)
    {
    	default:
    		// The kind wasn't valid, set it to the default
    		$kind = 'kind1';
    		// and fall through:
    	
    	case 'kind1':
    		// Do some stuff for kind 1 here
    		break;
    	
    	case 'kind2':
    		// do some stuff for kind2 here
    		break;
    	
    	// [...]
    	
    	case 'kindn':
    		// do some stuff for kindn here
    		break;
    	
    }
    
    // some more stuff that uses $kind here...

(In case it's not obvious what I'm trying to do is ensure $kind is valid, hence the default: case. But the switch also performs some operations, and then $kind is used after the switch as well. That's why default: falls through to the first case, and also sets $kind)

Suggestions? Is this normal/valid syntax?
