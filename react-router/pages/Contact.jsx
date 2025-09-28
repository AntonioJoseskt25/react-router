import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <h1>Contato</h1>
      <form>
        <label>Nome:</label>
        <input type="text" placeholder="Digite seu nome" />
        
        <label>Email:</label>
        <input type="email" placeholder="Digite seu email" />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Contact;
