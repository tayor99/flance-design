import { Icon } from "./Icon";

export interface FileUploaderProps {
  state?: "default" | "uploading" | "uploaded" | "error";
  fileName?: string;
  fileSize?: string;
  progress?: number;
  errorMessage?: string;
  className?: string;
}

export default function FileUploader({
  state = "default",
  fileName = "People.csv",
  fileSize = "2.5MB",
  progress = 100,
  errorMessage = "Missing/invalid attributes on lines: 2, 3, 55",
  className = "",
}: FileUploaderProps) {
  const isDefault = state === "default";
  const isUploaded = state === "uploaded";
  const isUploading = state === "uploading";
  const isError = state === "error";

  return (
    <div
      className={`w-[447px] bg-white border-2 border-dashed border-brg-black-300 rounded-lg flex flex-col items-center justify-center p-6 gap-4 relative transition-colors ${state === "default" ? "hover:border-brg-purple-500 hover:bg-brg-purple-25 cursor-pointer" : ""} ${isError ? "border-brg-red-400 bg-brg-red-25" : ""} ${className}`}
    >
      {/* Icon Graphic */}
      {isDefault && (
        <div className="w-14 h-14 bg-brg-black-50 rounded-full flex items-center justify-center text-brg-black-400 border border-brg-black-100 shadow-sm shrink-0">
          <Icon name="cloud-upload-alt" className="w-6 h-6 font-solid" />
        </div>
      )}

      {/* Primary Text Content */}
      <div className="flex flex-col items-center justify-center w-full gap-1 text-center">
        {/* Title */}
        <div className="font-sans font-medium text-body-md text-brg-black-800 flex items-center gap-2">
          {isDefault && "Drag and drop or click to upload a file"}
          {isError && (
            <>
              <Icon
                name="exclamation-circle"
                className="text-brg-red-600 w-4 h-4 font-solid"
              />
              {fileName}
            </>
          )}
          {(isUploaded || isUploading) && fileName}
        </div>

        {/* Subtitle / Status Row */}
        <div className="font-sans font-regular text-body-sm text-brg-black-500 flex items-center justify-center gap-2">
          {isDefault && "Only CSV formats, up to 50MB"}

          {(isUploaded || isUploading) && (
            <>
              <span>{fileSize}</span>
              <div className="w-px h-3 bg-brg-black-200 shrink-0" />
              <span>{progress}%</span>
              <div className="w-1 h-1 rounded-full bg-brg-black-200 shrink-0 mx-1" />

              {isUploaded && (
                <div className="flex items-center gap-1.5 text-brg-black-600">
                  <Icon
                    name="check-circle"
                    className="w-4 h-4 text-brg-green-700 font-solid"
                  />
                  <span>Upload successful</span>
                </div>
              )}
              {isUploading && (
                <div className="flex items-center gap-1.5 text-brg-black-600">
                  <Icon
                    name="spinner"
                    className="w-4 h-4 text-brg-purple-600 font-solid animate-spin"
                  />
                  <span>Uploading...</span>
                </div>
              )}
            </>
          )}

          {isError && <span className="text-brg-red-600">{errorMessage}</span>}
        </div>
      </div>

      {/* Action Links */}
      {isUploaded && (
        <button className="font-sans font-medium text-body-sm text-brg-black-800 underline hover:text-brg-purple-700 transition-colors">
          Change file
        </button>
      )}

      {isError && (
        <div className="flex items-center gap-3">
          <button className="font-sans font-medium text-body-sm text-brg-black-800 underline hover:text-brg-purple-700 transition-colors">
            Replace file
          </button>
          <div className="w-1 h-1 rounded-full bg-brg-black-200 shrink-0" />
          <button className="font-sans font-medium text-body-sm text-brg-black-800 underline hover:text-brg-purple-700 transition-colors">
            View errors
          </button>
        </div>
      )}
    </div>
  );
}
