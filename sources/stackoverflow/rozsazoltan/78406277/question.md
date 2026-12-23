# Stack Overflow Question 78406277

- Question ID: 78406277
- Title: Style for visitor counter React.js
- URL: https://stackoverflow.com/questions/78406277/style-for-visitor-counter-react-js
- Question author: Estherak23
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to create visitor counter for my website. I use api to get hit counter. I want to create something like this

[![enter image description here][1]][1]  

I try with code below but the result like this

[![enter image description here][2]][2]

I want to ask what I need to do to make it like the design I want. what code that I did wrong?

```js
function Card(props:any) {
  const count = `${props.number}`.split('');
 
  return (
    <div style={{ display: "flex" }}>
      {count.map((val) => (
        <div
          style={{
            fontSize: 42,
            marginRight: 10,
            background: "#8D0000",
            color: "white",
            width: 40,
            height: 55,
            fontWeight: "bold",
            textAlign: "center"
          }}
        >
          {val}
        </div>
      ))}
    </div>
  );
}

const Footer = () => {
  const [visitor, setvisitor] = useState<visitortype>();

  useEffect(() => {
    fetch('https://count.cab/hit/ghG6Oirn0b')
    .then(response => response.json())
    .then(allvisitor=>  console.log(allvisitor))
    .catch(error => console.log(error));
  }, []);

 return (
    <GridItem
      w="100%"
      h={{ base: "80px", lg: "300px" }}
      colSpan={{ base: 8, lg: 4 }}
    >
      <VStack
        align={{ base: "center", lg: "stretch" }}
        marginTop={{ base: "0", lg: "60px" }}
        marginLeft={{ base: "0", lg: "50px" }}
      >
       <Card number={visitor?.count}/>

      </VStack>
    </GridItem>
  );
};
```

<br><hr><br>
      
I also try using [react-flip-number](https://github.com/beekai-oss/react-flip-numbers) but still not like the style I want 
[![enter image description here][4]][4]

```
<FlipNumbers 
  height={25} 
  width={20}  
  color="white" 
  background="#8D0000"
  numberStyle={{
    fontSize: 16,
  }}
  play perspective={100} 
  numbers={`${visitor?.count ?? 0}`}
/>;
```


  [1]: https://i.sstatic.net/gwD9skmI.png
  [2]: https://i.sstatic.net/Jp1HJM42.png
  [4]: https://i.sstatic.net/M6f8vuBp.png
