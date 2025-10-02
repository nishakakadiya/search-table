import React from 'react'

const Entry = (props) => {
    return (
        <div className="table">
            {/* <p>{props?.id}       {props?.Nation}   {props?.idyear}   {props?.Population}  </p> */}
            <tr>
                            <th scope="row">{props?.web}</th>
                            <td>{props?.country}</td>
                            <td>{props?.domain}</td>
                            <td>{props?.code}</td>
                            </tr>
        </div>
    )
}

export default Entry
