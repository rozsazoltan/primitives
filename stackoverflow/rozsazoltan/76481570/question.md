# Stack Overflow Question 76481570

- Question ID: 76481570
- Title: How to lower space between label and field for Vuetify input controls?
- URL: https://stackoverflow.com/questions/76481570/how-to-lower-space-between-label-and-field-for-vuetify-input-controls
- Question author: baitendbidz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Given a customized Vuetify textfield as an example

([Playground][1])

    <template>
      <v-app>
        <v-container>
          <v-text-field
            label="label goes here"
            variant="plain"
            density="compact"
            hide-details="auto"
            color="primary"
            class="my-1"
            model-value="some text goes here"
          />
        </v-container>
      </v-app>
    </template>
    
    <style scoped>
      :deep(.v-input),
      :deep(.v-field),
      :deep(.v-label--clickable) {
        font-size: 12px;
      }
    
      :deep(.v-label.v-field-label) {
        font-size: 10px;
      }
    </style>

The vertical space between the label and the content is too much

[![enter image description here][2]][2]

What is the best way to lower the space? I tried to add

      .v-input {
        height: 4px;
        min-height: 4px;
        max-height: 4px;
      }
    
      .v-field {
        height: 4px;
        min-height: 4px;
        max-height: 4px;
      }
    
      .v-text-field {
        height: 4px;
        min-height: 4px;
        max-height: 4px;
      }

to see what happens but nothing changed.


  [1]: https://play.vuetifyjs.com/#eNqlUttO3DAQ/RXLT0Vax6X0Kd1W9DsID954tuvim+xJYEH774y9iQgBCSSe7DlnZs7MsW+e+N8Ym3EA3vItgotWIfzpPGPbUagY67UGffCojIc0QRVEeECxN2D1DDJm1Q7s747Xk/0LkNkBEnT8JWVUySiPlER6xi8pDT4bPBLVBxdVj0vyYDQIDTSHzZShBgxLug82pNI0GafS8RVlVS4l7igul7gLGqwYlR2A2BwcsLLTe2PL2Qu5NqMgZ6+2cuEhhRmPFljuQwRdU1sNEL81ozA+DnixeYVVI1dYdVGI3pr+Tu0sXLCn8xh7GkFk8wgtu/wRH34V9FRE18Vz43P0bv33l/qtrDPTsHzDjYshoXAqNv9z8PRHanE3Ebnj7dyu4/SJStzxA2LMrZS99lRG/poxNR5Q+ujkNaXJNHg0jp4yuOur5qr5KbXJuIQbyE7sUrjPkKhJx6srkwyaPT3uh1JT5lJhgooVuUi8aS1Jb4QkEnhNr58+u9GqbKm5ot5sNhl/Ir+t8Xd5ZXWfq80385BfWrk2K51ui+Bpw2siKZ/P22dFq1MS
  [2]: https://i.sstatic.net/ZxcQM.png
