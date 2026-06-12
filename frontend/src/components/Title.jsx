
const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-2 items-center justify-center mb-3 font-primary">
      <h3 className="text-heading font-semibold lg:text-4xl">{text1} <span className="text-primary font-semibold">{text2}</span></h3>
    </div>
  )
}

export default Title