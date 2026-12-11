function Header({ title, subtitle }) {
 return (
 <header className="header">
 <h1 className="title">{title}</h1>
 <p>{subtitle}</p>
 </header>
 );
}
export default Header;