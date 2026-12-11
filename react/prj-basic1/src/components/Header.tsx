type HeaderProps = {
  title: string;
  subtitle: string;
};

function Header(props: HeaderProps) {
  const { title, subtitle } = props;

  return (
    <header className= "bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100 px-6 py-8 text-purple-900" >
    <h2 className="text-4xl font-bold" > { title } </h2>
      < p className = "mt-1 text-purple-700" > { subtitle } </p>
        </header>
  );
}

export default Header;



