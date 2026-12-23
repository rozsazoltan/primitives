# Stack Overflow Question 79414999

- Question ID: 79414999
- Title: The cursor-pointer is not only active over the text
- URL: https://stackoverflow.com/questions/79414999/the-cursor-pointer-is-not-only-active-over-the-text
- Question author: user29114910
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to make a box where text can wrap but the wrapped text line should not be larger than its actual size:
```html
<View className="w-[500px]">
  <View className="grid grid-cols-[95%,5%] border-2">
    <View className="w-full">
      <Pressable onPressOut={() => { }} className="flex self-start max-w-[100%]">
        <Text className="text-[16px] hover:text-[#000013] select-none text-wrap cursor-pointer underline">
          Test this is a long text test test test
        </Text>
      </Pressable>
    </View>
    <Delete />
  </View>
</View>
```

As you can guess, the text hover is triggered at the width of the upper line.

[![enter image description here](https://i.sstatic.net/f1As3k6t.png)](https://i.sstatic.net/f1As3k6t.png)

For reference, normally the text does not trigger a hover when it is not actually being hovered:

[![enter image description here](https://i.sstatic.net/Wsu9HZwX.png)](https://i.sstatic.net/Wsu9HZwX.png)

What would I have to change, so hovering the wrapped text line is only triggered when it is really being hovered.

I tried adding `whitespace-nowrap`:
```html
<Text className="whitespace-nowrap ...">
```

However, that does not change anything.
