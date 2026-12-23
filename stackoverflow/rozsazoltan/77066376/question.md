# Stack Overflow Question 77066376

- Question ID: 77066376
- Title: TS2532: Object is possibly 'undefined'
- URL: https://stackoverflow.com/questions/77066376/ts2532-object-is-possibly-undefined
- Question author: Ismail Yanık
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I try to an API calls and I generate class for API response model but I can't get reponse values.
Here is y codes.

I Made app component.ts like that ons_list is my response object but I can't get ons_list.success

home.component.ts

```
import { Component, OnInit } from '@angular/core';
import { getOnsService } from "../../service/getOns.service";
import { result } from "../../model/result";
import { gold } from "../../model/gold.model";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  providers: [],
})
export class HomeComponent implements OnInit {
  ons_list?: gold;
  ngOnInit(): void {
    this.get_Ons()
  }

  constructor(private service: getOnsService) {
    service.getOns().subscribe((response: gold) => {
      this.ons_list = response;
    });
    console.log(this.ons_list);
  }
  get_Ons() {
    this.service.getOns().subscribe((response: gold) => {
      this.ons_list = response;
    });
    console.log(this.ons_list);
  }
}
```

getOns.service.ts

```
import { Injectable } from "@angular/core";
import { HttpHeaders, HttpClient, HttpErrorResponse } from "@angular/common/http";
import { result } from "../model/result";
import { Observable } from "rxjs";
import { gold } from "../model/gold.model";

@Injectable({
  providedIn: 'root'
})
export class getOnsService {
  getheaders() {
    return new HttpHeaders({
      "Content-Type": "application/json",
      'Authorization': 'apikey 71kRhLc4nPehMJ6iPerw4s:4qStHMIhye28Ih4HjrqqFg'
    });
  }
  header = this.getheaders();
  constructor(private http: HttpClient) { }
  root_url = "https://api.collectapi.com/economy/";
  getOns(): Observable<gold> {
    return this.http.get<gold>(this.root_url + "goldPrice", { headers: this.header });
  }
}
```

gold.model.ts

```
import { result } from "./result";

export class gold {
  success?: string;
  result?: result[];
}
```

result.model.ts

```
export class result {
  name?: string;
  buy?: number;
  sell?: string;
}
```

home.component.html

```html
<div class="grid">
  <div class="col-3 ">
    <p-card header="ONS">

      <ul>
        <li>
          {{ons_list.success}}
        </li>
      </ul>

    </p-card>
  </div>
```

This is my error

[![enter image description here][1]][1]

This is API service

[![enter image description here][2]][2]

  [1]: https://i.sstatic.net/fjLKW.png
  [2]: https://i.sstatic.net/TFkMI.png
