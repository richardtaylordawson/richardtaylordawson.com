import React, { useEffect, useRef, useState } from "react"
import styled from "@emotion/styled"
import { Input, Textarea, Button, Label, H3, P } from ".."
import { Breakpoints } from "../utils"

// v1 is kept online as an archive. The form is only for show: submitting it
// sends nothing and swaps in a message saying so.
export const Form = () => {
  const [submitted, setSubmitted] = useState(false)
  const responseRef = useRef(null)

  useEffect(() => {
    if (submitted) {
      responseRef.current.focus()
    }
  }, [submitted])

  const handleSubmit = event => {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Response ref={responseRef} tabIndex={-1}>
        <H3>This form is just for show</H3>
        <P>
          Your message wasn't sent. This is the 2019 version of my site, kept
          online for history's sake, and its contact form no longer works.
        </P>
        <P>
          To get in touch, visit my{" "}
          <a href="https://www.richardtaylordawson.com">current site</a>.
        </P>
      </Response>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <Container>
        <Label forTarget="name">Name</Label>
        <Input type="text" name="name" id="name" />
        <Label forTarget="email">Email</Label>
        <Input type="text" name="email" id="email" />
        <Label forTarget="message">Message</Label>
        <Textarea name="message" id="message" />
        <Button button={true} fullWidth={true}>
          Submit
        </Button>
      </Container>
    </form>
  )
}

const Container = styled.div`
  ${Breakpoints["large-up"]} {
    padding: 40px;
  }
`

const Response = styled.div`
  &:focus {
    outline: 0;
  }

  a {
    color: var(--primary);
  }

  h3 {
    margin-top: 40px;
  }

  ${Breakpoints["large-up"]} {
    padding: 40px;
  }
`
