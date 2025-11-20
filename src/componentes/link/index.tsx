import React from 'react'
import style from './Link.module.css'

const Link = ({ children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return <a className={style.Link} {...rest}> {children} </a>
}

export default Link; 