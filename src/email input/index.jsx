import {memo,useCallback,useId,useMemo,useState} from "react";
import Label from "../label";
import {mergeClasses} from "../utils/classMerger";

const CONTAINER_STANDARD_CLASS = "mb-4";
const CONTAINER_FLOATING_CLASS = "relative my-3 mx-2";
const STANDARD_INPUT_BASE = "w-full ps-3 py-2 pe-10 border rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-colors duration-200";
const FLOATING_INPUT_BASE = "block w-full ps-2.5 py-2.5 pe-10 text-sm text-gray-900 dark:text-white rounded-lg border appearance-none focus:outline-none focus:ring-0 transition-colors duration-200";
const ICON_WRAPPER_CLASS = "absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none";

function getInputStateClasses({floating,error,disabled,bgColor,borderColor}){
	if(floating){
		const border = error?"border-red-500 focus:border-red-500":`${borderColor} focus:border-cyan-500 dark:focus:border-cyan-500`;
		const background = disabled?"bg-gray-100 dark:bg-gray-700 cursor-not-allowed":bgColor;
		return `${border} ${background}`;
	}
	const border = error?"border-red-500 focus:ring-red-400":`${borderColor} focus:ring-cyan-500`;
	const background = disabled?"opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800":bgColor;
	return `${border} ${background}`;
}
const EmailInput = memo(function EmailInput({
	label,
	value,
	onChange,
	onFocus,
	onBlur,
	floating = false,
	error = "",
	required = false,
	disabled = false,
	id,
	name,
	placeholder = "",
	bgColor,
	borderColor = "border-gray-300 dark:border-gray-600",
	autoComplete = "email",
	className = "",
	inputClassName = "",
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
	const inputClass = useMemo(() => {
		const base = floating?FLOATING_INPUT_BASE:STANDARD_INPUT_BASE;
		const state = getInputStateClasses({
			floating,
			error:hasError,
			disabled,
			bgColor:resolvedBgColor,
			borderColor
		});
		const combined = `${base} ${state}`;
		return inputClassName?mergeClasses(combined,inputClassName):combined;
	},[floating,hasError,disabled,resolvedBgColor,borderColor,inputClassName]);
	function getIconColorClass(hasError,isFocused){
		if(hasError){
			return "text-red-500 dark:text-red-400";
		}
		if(isFocused){
			return "text-cyan-500 dark:text-cyan-400";
		}
		return "text-gray-500 dark:text-gray-400";
	}
	const iconColorClass = getIconColorClass(hasError,isFocused);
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
				<input
					ref={ref}
					type="email"
					id={fieldId}
					name={name}
					value={value}
					onChange={onChange}
					onFocus={handleFocus}
					onBlur={handleBlur}
					disabled={disabled}
					required={required}
					placeholder={effectivePlaceholder}
					autoComplete={autoComplete}
					aria-invalid={hasError||undefined}
					className={inputClass}
					{...props}
				/>
				{floating&&label&&(
					<Label
						htmlFor={fieldId}
						floating
						isActive={isActive}
						isFocused={isFocused}
						error={hasError}
						disabled={disabled}
						required={required}
						bgColor={resolvedBgColor}
					>
						{label}
					</Label>
				)}
				<div className={ICON_WRAPPER_CLASS}>
					<svg aria-hidden="true" className={`h-5 w-5 transition-colors duration-200 ${iconColorClass}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
					</svg>
				</div>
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

EmailInput["displayName"] = "EmailInput";

export {EmailInput};
export default EmailInput;