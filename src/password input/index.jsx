import {memo,useCallback,useId,useMemo,useState} from "react";
import Label from "../label";
import {mergeClasses} from "../utils/classMerger";

const CONTAINER_STANDARD_CLASS = "mb-4";
const CONTAINER_FLOATING_CLASS = "relative my-3 mx-2";
const STANDARD_INPUT_BASE = "w-full ps-3 py-2 pe-10 border rounded-md text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-colors duration-200";
const FLOATING_INPUT_BASE = "block w-full ps-2.5 py-2.5 pe-10 text-sm text-gray-900 dark:text-white rounded-lg border appearance-none focus:outline-none focus:ring-0 transition-colors duration-200";
const TOGGLE_BUTTON_BASE = "absolute inset-y-0 right-0 flex items-center pr-3 transition-colors duration-200 focus:outline-none";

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
const PasswordInput = memo(function PasswordInput({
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
	autoComplete = "current-password",
	className = "",
	inputClassName = "",
	ref,
	...props
}){
	const [showPassword,setShowPassword] = useState(false);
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
	const toggleShowPassword = useCallback(() => {
		if(disabled){
			return;
		}
		setShowPassword((prev) => !prev);
	},[disabled]);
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
	function getButtonColorClass(disabled,hasError){
		if(disabled){
			return "text-gray-400 dark:text-gray-500 cursor-not-allowed";
		}
		if(hasError){
			return "text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 cursor-pointer";
		}
		return "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer";
	}
	const buttonColorClass = getButtonColorClass(disabled,hasError);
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
					type={showPassword?"text":"password"}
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
				<button
					type="button"
					onClick={toggleShowPassword}
					disabled={disabled}
					aria-label={showPassword?"Ocultar contraseña":"Mostrar contraseña"}
					aria-pressed={showPassword}
					className={`${TOGGLE_BUTTON_BASE} ${buttonColorClass}`}
				>
					{showPassword?(
						<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
						</svg>
					):(
						<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
						</svg>
					)}
				</button>
			</div>
			{hasError&&typeof error==="string"&&(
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

PasswordInput["displayName"] = "PasswordInput";

export {PasswordInput};
export default PasswordInput;