type CreateAvatarProps = {
  name: string;
};

function CreateAvatar({ name }: CreateAvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-2xl font-bold border-2 border-indigo-200">
      {initials}
    </div>
  );
}

export default CreateAvatar;
