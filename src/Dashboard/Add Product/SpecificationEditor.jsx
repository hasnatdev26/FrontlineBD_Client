import { useRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import {
    parseSpecificationPaste,
    specificationsToHtml,
} from "./specificationPaste";

const toolbarModules = {
    toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ align: [] }],
        [{ color: [] }, { background: [] }],
        ["link"],
        ["clean"],
    ],
};

const editorFormats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "align",
    "color",
    "background",
    "link",
];

const SpecificationEditor = ({ value, onChange }) => {
    const quillRef = useRef(null);

    const handlePasteCapture = (event) => {
        const pastedText =
            event.clipboardData?.getData("text/plain") || "";
        const pastedGroups = parseSpecificationPaste(pastedText);
        const pastedFieldCount = pastedGroups.reduce(
            (total, group) => total + group.fields.length,
            0
        );
        const isStructuredPaste =
            /[\r\n\t|]/.test(pastedText) ||
            pastedFieldCount > 1 ||
            /^\s*(?:[-*+•]|\d+[.)]|#{1,6}\s)/m.test(pastedText);

        if (pastedFieldCount === 0 || !isStructuredPaste) return;

        const editor = quillRef.current?.getEditor();
        if (!editor) return;

        event.preventDefault();
        event.stopPropagation();
        editor.clipboard.dangerouslyPasteHTML(
            specificationsToHtml(pastedGroups)
        );
    };

    return (
        <div
            className="description-editor specification-editor bg-white"
            onPasteCapture={handlePasteCapture}
        >
            <ReactQuill
                ref={quillRef}
                theme="snow"
                value={value || ""}
                onChange={onChange}
                modules={toolbarModules}
                formats={editorFormats}
                placeholder="Write or paste specifications here. Use headings for groups."
            />
        </div>
    );
};

export default SpecificationEditor;
