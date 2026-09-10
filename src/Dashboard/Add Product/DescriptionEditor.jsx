import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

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

const viewModules = {
    toolbar: false,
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

export const getCleanDescription = (html) => {
    if (!html) {
        return "";
    }

    const text = html
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .trim();

    return text ? html : "";
};

const DescriptionEditor = ({
    value,
    onChange,
    placeholder = "Enter product description",
}) => {
    return (
        <div className="description-editor bg-white">
            <ReactQuill
                theme="snow"
                value={value || ""}
                onChange={onChange}
                modules={toolbarModules}
                formats={editorFormats}
                placeholder={placeholder}
            />
        </div>
    );
};

export const DescriptionView = ({ value }) => {
    const html = getCleanDescription(value);

    if (!html) {
        return (
            <p className="text-gray-500">No description available.</p>
        );
    }

    return (
        <div className="description-preview">
            <ReactQuill
                theme="snow"
                value={html}
                readOnly
                modules={viewModules}
                formats={editorFormats}
            />
        </div>
    );
};

export default DescriptionEditor;
