import React, { useState } from "react"
import styled from "@emotion/styled"
import PropTypes from "prop-types"
import { SocialIcon } from ".."
import CodeWars from "./icons/codewars.svg"
import Github from "./icons/github.svg"
import Instagram from "./icons/instagram.svg"
import LinkedIn from "./icons/linkedin.svg"
import Twitter from "./icons/twitter.svg"

// The Twitter account no longer exists, so its icon shows a notice instead of
// linking anywhere.
export const SocialIcons = ({ textAlign }) => {
  const [showTwitterNotice, setShowTwitterNotice] = useState(false)

  return (
    <SocialIconsContainer textAlign={textAlign}>
      <Icons>
        <SocialIcon
          href="https://github.com/richardtaylordawson"
          target="_blank"
          src={Github}
          alt="github logo"
        />
        <SocialIcon
          href="https://www.linkedin.com/in/taylor-dawson-482927123/"
          target="_blank"
          src={LinkedIn}
          alt="linked in logo"
        />
        <IconButton type="button" onClick={() => setShowTwitterNotice(true)}>
          <img src={Twitter} alt="twitter logo (account deleted)" />
        </IconButton>
        <SocialIcon
          href="https://www.codewars.com/users/richardtaylordawson"
          target="_blank"
          src={CodeWars}
          alt="codewars logo"
        />
        <SocialIcon
          href="https://www.instagram.com/rtdaws003/"
          target="_blank"
          src={Instagram}
          alt="instagram logo"
        />
      </Icons>
      <Notice role="status">
        {showTwitterNotice && "My Twitter account has since been deleted."}
      </Notice>
    </SocialIconsContainer>
  )
}

const SocialIconsContainer = styled.div`
  margin-bottom: 30px;
  text-align: ${props => (props.textAlign ? props.textAlign : "left")};
`

const Icons = styled.div`
  *:not(:last-child) {
    margin-right: 20px;
  }
`

const IconButton = styled.button`
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
  padding: 0;
`

const Notice = styled.div`
  color: var(--text);
  font-size: 16px;

  &:not(:empty) {
    margin-top: 15px;
  }
`

SocialIcons.propTypes = {
  textAlign: PropTypes.string,
}
