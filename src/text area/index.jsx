import {memo,useCallback,useId,useMemo,useState} from "react";
import Label from "../label";
import {mergeClasses} from "../utils/classMerger";

const CONTAINER_STANDARD_CLASS = "mb-4";
const CONTAINER_FLOATING_CLASS = "relative mx-2 my-3";
const STANDARD_TEXTAREA_BASE = "block w-full px-3 py-2 text-sm text-gray-900 dark:text-white border rounded-md focus:outline-none focus:ring-2 resize-none transition-colors duration-200";
const FLOATING_TEXTAREA_BASE = "block p-2.5 w-full text-sm text-gray-900 dark:text-white rounded-lg border appearance-none focus:outline-none focus:ring-0 resize-none transition-colors duration-200";

function getTextareaStateClasses({floating,error,disabled,bgColor,borderColor}){
	if(floating){
		const border = error?"border-red-500 focus:border-red-500":`${borderColor} focus:border-cyan-500 dark:focus:border-cyan-500`;
		const background = disabled?"bg-gray-100 dark:bg-gray-700 cursor-not-allowed":bgColor;
		return `${border} ${background}`;
	}
	const border = error?"border-red-500 focus:ring-red-400":`${borderColor} focus:ring-cyan-500`;
	const background = disabled?"opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800":bgColor;
	return `${border} ${background}`;
}
const TextArea = memo(function TextArea({
	label,
	value,
	onChange,
	onFocus,
	onBlur,
	floating = true,
	error = "",
	required = false,
	disabled = false,
	id,
	name,
	placeholder = "",
	rows = 4,
	bgColor,
	borderColor = "border-gray-300 dark:border-gray-600",
	className = "",
	textareaClassName = "",
	ref,
	...props
}){
	const [isFocused,setIsFocused] = useState(false);
	const generatedId = useId();
	const fieldId = id||generatedId;
	const resolvedBgColor = bgColor??(floating?"bg-white dark:bg-gray-900":"bg-gray-50 dark:bg-gray-900");
	const hasValue = (value!==undefined)&&(value!==null)&&(value.toString().length>0);
	const isActive = isFocused||hasValue;
	const hasError = Boolean(error);
	const handleFocus = useCallback(
		(e) => {
			setIsFocused(true);
			onFocus?.(e);
		},
		[onFocus]
	);
	const handleBlur = useCallback(
		(e) => {
			setIsFocused(false);
			onBlur?.(e);
		},
		[onBlur]
	);
	const containerClass = useMemo(() => {
		const base = floating?CONTAINER_FLOATING_CLASS:CONTAINER_STANDARD_CLASS;
		return className?mergeClasses(base,className):base;
	},[floating,className]);
	const textareaClass = useMemo(() => {
		const base = floating?FLOATING_TEXTAREA_BASE:STANDARD_TEXTAREA_BASE;
		const state = getTextareaStateClasses({
			floating,
			error:hasError,
			disabled,
			bgColor:resolvedBgColor,
			borderColor
		});
		const combined = `${base} ${state}`;
		return textareaClassName?mergeClasses(combined,textareaClassName):combined;
	},[floating,hasError,disabled,resolvedBgColor,borderColor,textareaClassName]);
	const effectivePlaceholder = (floating&&!isActive)?"":placeholder;
	return(
		<div className={containerClass}>
			{!floating&&label&&(
				<Label
					htmlFor={fieldId}
					required={required}
					error={hasError}
					disabled={disabled}
				>
					{label}
				</Label>
			)}
			<div className="relative">
				<textarea
					ref={ref}
					id={fieldId}
					name={name}
					value={value}
					onChange={onChange}
					onFocus={handleFocus}
					onBlur={handleBlur}
					disabled={disabled}
					required={required}
					placeholder={effectivePlaceholder}
					rows={rows}
					aria-invalid={hasError||undefined}
					className={textareaClass}
					{...props}
				/>
				{floating&&label&&(
					<Label htmlFor={fieldId} floating isActive={isActive} isFocused={isFocused} error={hasError} disabled={disabled} required={required} bgColor={resolvedBgColor} className={isActive?"":"top-2.5 translate-y-0 scale-100"}>
						{label}
					</Label>
				)}
			</div>
			{hasError&&(typeof error==="string")&&(
				<p className="mt-2 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
					<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
						<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
					</svg>
					<span>{error}</span>
				</p>
			)}
		</div>
	);
});

TextArea["displayName"] = "TextArea";

export {TextArea};
export default TextArea;