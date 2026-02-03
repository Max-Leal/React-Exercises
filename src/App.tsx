import { Box, Container, List, ListItem, Typography } from "@mui/material"
import { useState } from "react"

function App() {
  const [list, setList] = useState([
    { id: '1', title: "Make coffee", description: "Boil water and throw coffee on it", completed: false }
  ])
  const [titleValue, setTitleValue] = useState("")
  const [descriptionValue, setDescriptionValue] = useState("")

  console.log(list)
  return (

    <Container sx={{ 
      bgcolor: '#ececec',
      height: '100vh'
      }}>
      <Typography sx={{ py: '16px'}} variant="h3">Task-list</Typography>

      <Box>
        <input type="text" placeholder="What needs to be done?" value={titleValue} onChange={(e) => setTitleValue(e.target.value)} />
        <input type="text" placeholder="Description of that" value={descriptionValue} onChange={(e) => setDescriptionValue(e.target.value)} />
        <button onClick={() => {
          setList([...list, { id: (list.length + 1).toString(), title: titleValue, description: descriptionValue, completed: false }])
        }}>Add</button>
      </Box>

      <Box >
        <List>
          {list.map((listItem) => (
            <ListItem key={listItem.id} sx={{ display: 'grid'}}> // stoped here
              <input
                type="checkbox"
                checked={listItem.completed}
                onChange={() =>
                  setList(
                    list.map((item) =>
                      item.id === listItem.id
                        ? { ...item, completed: !item.completed }
                        : item
                    )
                  )
                }
              />

              <h3>{listItem.title}</h3>
              <p>{listItem.description}</p>
              
            </ListItem>
          ))}
        </List>
      </Box>
    </Container>

  )
}

export default App
