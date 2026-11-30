'use client'

import React from 'react'
import Enquery_Form from './Enquery_Form'
import EnqueryImage from './EnqueryImage'

const FormSection = () => {
  return (
    <>
      <div className='flex justify-center gap-1 items-center overflow-hidden'>

        <Enquery_Form/>
        <EnqueryImage/>
      </div>
    </>
  )
}

export default FormSection