import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";

const Login = ({ setIsAuthenticated }) => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        if (data) {
            console.log(data);
            setIsAuthenticated(true);
            navigate('/dashboard', { replace: true })
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="firstName">First Name:</label>
                <input
                    id="firstName"
                    {...register('firstName', { required: 'First name is required' })}
                />
                {errors.firstName && <p>{errors.firstName.message}</p>}
            </div>

            <div>
                <label htmlFor="email">Email:</label>
                <input
                    id="email"
                    type="email"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Invalid email address',
                        },
                    })}
                />
                {errors.email && <p>{errors.email.message}</p>}
            </div>

            <button type="submit">Submit</button>
        </form>
    );
};

export default Login;
