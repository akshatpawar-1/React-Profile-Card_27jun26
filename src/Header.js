function Header(props)
{
	return(
		<>
			<h1>{props.name}</h1>
			<h3>{props.role}</h3>
		</>
	);
}
export default Header;