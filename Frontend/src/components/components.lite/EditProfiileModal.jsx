import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector, useDispatch } from "react-redux";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const EditProfiileModal = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    name: user?.fullname || "",
    email: user?.email || "",
    phone: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  useEffect(() => {
    if (open && user) {
      setInput({
        name: user?.fullname || "",
        email: user?.email || "",
        phone: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.join(", ") || "",
        file: null,
      });
    }
  }, [open, user]);

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const FileChangehandler = (e) => {
    const file = e.target.files?.[0];
    setInput({
      ...input,
      file,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("fullname", input.name);
      formData.append("email", input.email);
      formData.append("phoneNumber", input.phone);
      formData.append("bio", input.bio);
      formData.append("skills", input.skills);

      if (input.file) {
        formData.append("file", input.file);
      }

      const res = await axios.post(
        `${USER_API_ENDPOINT}/profile/update`,
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="sm:max-w-[520px] rounded-2xl border border-slate-200"
        onInteractOutside={() => setOpen(false)}
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">
            Edit Profile
          </DialogTitle>
          <DialogDescription className="text-slate-500">
            Update your contact details, bio, skills, and resume.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-name" className="text-slate-700 font-semibold">
                Full Name
              </Label>
              <Input
                id="edit-name"
                type="text"
                name="name"
                value={input.name}
                onChange={changeEventHandler}
                className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              />
            </div>

            <div>
              <Label htmlFor="edit-email" className="text-slate-700 font-semibold">
                Email
              </Label>
              <Input
                id="edit-email"
                type="email"
                name="email"
                value={input.email}
                onChange={changeEventHandler}
                className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-phone" className="text-slate-700 font-semibold">
                Phone
              </Label>
              <Input
                id="edit-phone"
                type="tel"
                name="phone"
                value={input.phone}
                onChange={changeEventHandler}
                className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              />
            </div>

            <div>
              <Label htmlFor="edit-skills" className="text-slate-700 font-semibold">
                Skills (comma-separated)
              </Label>
              <Input
                id="edit-skills"
                type="text"
                name="skills"
                value={input.skills}
                onChange={changeEventHandler}
                placeholder="React, Node.js, TypeScript"
                className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="edit-bio" className="text-slate-700 font-semibold">
              Bio
            </Label>
            <Input
              id="edit-bio"
              type="text"
              name="bio"
              value={input.bio}
              onChange={changeEventHandler}
              placeholder="Frontend engineer passionate about clean UI"
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200"
            />
          </div>

          <div>
            <Label htmlFor="edit-file" className="text-slate-700 font-semibold">
              Resume (PDF)
            </Label>
            <Input
              id="edit-file"
              type="file"
              name="file"
              accept="application/pdf"
              onChange={FileChangehandler}
              className="mt-1.5 rounded-xl bg-slate-50/70 border-slate-200 file:mr-3 file:text-[#00A264] file:font-semibold"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#00A264] hover:bg-[#008b55] text-white font-semibold cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfiileModal;
