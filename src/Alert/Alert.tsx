import type { ReactNode } from "react";
import  Styles  from './Alert.module.css'

export default function Alert({children} : {children : ReactNode}) {
  return (
    <div className={Styles.alert}>{children}</div>
  )
}
