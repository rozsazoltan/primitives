# Stack Overflow Question 79481073

- Question ID: 79481073
- Title: How to customize HeroUI Table header when isHeaderSticky prop applied?
- URL: https://stackoverflow.com/questions/79481073/how-to-customize-heroui-table-header-when-isheadersticky-prop-applied
- Question author: Dreamer64
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Using (Vite + ReactJS + Tailwind CSS v3 + HeroUI)

If we applied `isHeaderSticky` prop on a HeroUI Table, it would add another style like some kind of shadow or outline or maybe sort of border, how can we remove that?

[![enter image description here](https://i.sstatic.net/7A8Rn5Ie.png)](https://i.sstatic.net/7A8Rn5Ie.png)

My code to produce the picture above is:

      <Table
        removeWrapper
        isHeaderSticky                    
        classNames={{ 
          th: ["!rounded-none", "!shadow-none", "!border-none"],          
        }}
        >
        <TableHeader>
          <TableColumn key="name">NAME</TableColumn>
          <TableColumn key="role">ROLE</TableColumn>
          <TableColumn key="status">STATUS</TableColumn>
        </TableHeader>
        <TableBody items={items} emptyContent={"No permits found"}>              
        </TableBody>
      </Table>

I tried to add this:

```
classNames={{
  th: ["!border-none", "!rounded-none", "!shadow-none"],
}}
```

but it's not working, so any idea please?
