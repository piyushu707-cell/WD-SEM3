import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3000";

function App() {

    const [filename, setFilename] = useState("");
    const [content, setContent] = useState("");
    const [fileContent, setFileContent] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");


    // =====================================
    // SHOW MESSAGE
    // =====================================

    const showMessage = (text, type) => {
        setMessage(text);
        setMessageType(type);
    };


    // =====================================
    // CREATE / WRITE FILE
    // =====================================

    const createFile = async () => {

        if (!filename.trim()) {
            showMessage("Please enter a filename.", "error");
            return;
        }

        try {

            const response = await axios.post(
                `${API}/api/write`,
                {
                    filename: filename,
                    content: content
                }
            );

            showMessage(response.data.message, "success");

            setFileContent(content);

        } catch (error) {

            showMessage(
                error.response?.data?.message || "Unable to create file.",
                "error"
            );
        }
    };


    // =====================================
    // READ FILE
    // =====================================

    const readFile = async () => {

        if (!filename.trim()) {
            showMessage("Please enter a filename.", "error");
            return;
        }

        try {

            const response = await axios.get(
                `${API}/api/read?filename=${encodeURIComponent(filename)}`
            );

            setFileContent(response.data.content);

            showMessage("File loaded successfully.", "success");

        } catch (error) {

            setFileContent("");

            showMessage(
                error.response?.data?.message || "Unable to read file.",
                "error"
            );
        }
    };


    // =====================================
    // APPEND FILE
    // =====================================

    const appendFile = async () => {

        if (!filename.trim()) {
            showMessage("Please enter a filename.", "error");
            return;
        }

        if (!content) {
            showMessage("Please enter content to append.", "error");
            return;
        }

        try {

            const response = await axios.post(
                `${API}/api/append`,
                {
                    filename: filename,
                    content: content
                }
            );

            showMessage(response.data.message, "success");

            // Read updated file automatically
            const updatedFile = await axios.get(
                `${API}/api/read?filename=${encodeURIComponent(filename)}`
            );

            setFileContent(updatedFile.data.content);

        } catch (error) {

            showMessage(
                error.response?.data?.message || "Unable to append file.",
                "error"
            );
        }
    };


    // =====================================
    // DELETE FILE
    // =====================================

    const deleteFile = async () => {

        if (!filename.trim()) {
            showMessage("Please enter a filename.", "error");
            return;
        }

        try {

            const response = await axios.delete(
                `${API}/api/delete?filename=${encodeURIComponent(filename)}`
            );

            showMessage(response.data.message, "success");

            setFileContent("");
            setContent("");

        } catch (error) {

            showMessage(
                error.response?.data?.message || "Unable to delete file.",
                "error"
            );
        }
    };


    return (
        <div className="app">

            {/* HEADER */}

            <header className="header">

                <div className="logo">
                    <div className="logo-icon">F</div>

                    <div>
                        <h1>File Manager</h1>
                        <p>Simple local file management</p>
                    </div>
                </div>

                <div className="server-status">
                    <span className="status-dot"></span>
                    Server Connected
                </div>

            </header>


            {/* MAIN */}

            <main className="container">

                <div className="page-heading">
                    <h2>Manage your files</h2>

                    <p>
                        Create, read, update and delete your text files.
                    </p>
                </div>


                {/* FILE INPUT CARD */}

                <section className="file-card">

                    <div className="card-header">

                        <div>
                            <h3>File Details</h3>
                            <p>Enter the file you want to manage.</p>
                        </div>

                    </div>


                    <div className="input-group">

                        <label>Filename</label>

                        <input
                            type="text"
                            placeholder="example.txt"
                            value={filename}
                            onChange={(e) => setFilename(e.target.value)}
                        />

                    </div>


                    <div className="input-group">

                        <label>Content</label>

                        <textarea
                            placeholder="Write something..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />

                    </div>


                    {/* ACTION BUTTONS */}

                    <div className="actions">

                        <button
                            className="btn create"
                            onClick={createFile}
                        >
                            <span>＋</span>
                            Create
                        </button>


                        <button
                            className="btn read"
                            onClick={readFile}
                        >
                            <span>⌕</span>
                            Read
                        </button>


                        <button
                            className="btn append"
                            onClick={appendFile}
                        >
                            <span>＋</span>
                            Append
                        </button>


                        <button
                            className="btn delete"
                            onClick={deleteFile}
                        >
                            <span>×</span>
                            Delete
                        </button>

                    </div>

                </section>


                {/* MESSAGE */}

                {message && (

                    <div className={`message ${messageType}`}>

                        <span>
                            {messageType === "success" ? "✓" : "!"}
                        </span>

                        {message}

                    </div>

                )}


                {/* FILE CONTENT */}

                <section className="content-card">

                    <div className="content-header">

                        <div>
                            <h3>File Content</h3>

                            <p>
                                {filename
                                    ? filename
                                    : "No file selected"}
                            </p>
                        </div>

                    </div>


                    <div className="editor">

                        {fileContent ? (

                            <pre>{fileContent}</pre>

                        ) : (

                            <div className="empty-state">

                                <div className="empty-icon">
                                    ◫
                                </div>

                                <h4>No content to display</h4>

                                <p>
                                    Enter a filename and use the Read
                                    button to view its content.
                                </p>

                            </div>

                        )}

                    </div>

                </section>

            </main>


            {/* FOOTER */}

            <footer>

                <span>Node.js + React</span>

                <span>Local File Manager</span>

            </footer>

        </div>
    );
}

export default App;