# Stack Overflow Question 78441002

- Question ID: 78441002
- Title: Object is possibly 'undefined' in vue3 typescript
- URL: https://stackoverflow.com/questions/78441002/object-is-possibly-undefined-in-vue3-typescript
- Question author: user824624
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The code below is based on vue3 with typescript used.

    export interface TenantDto {
      uuid: string;
      name: string;
    }
    
    export const useTenantStore = defineStore('tenant', {
      state: () => ({
        tenants: [],
      }),
      actions: {
        setMyTenants: (payload: TenantDto[]) => {
          this.tenants = payload;
        },
      }
    );

compiling the code in production produces a error on the line 

    this.tenants = payload;

> The error is saying Object is possibly 'undefined'.

how would I get it around ?
