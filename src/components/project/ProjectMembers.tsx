import inviteIcon from '../../assets/InviteIcon.png';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { getProjectMembers } from '../../store/projectSlice';
import BreadCrumb from '../../shared/BreadCrumb';
import { MemberSkeleton } from './MemberSkelton';
import { getInitials } from '../../utils/Helper';
import InviteMemberModal from '../inviteMemberModal/InviteMemberModal';

export default function ProjectMembers() {
  const { members, loading } = useAppSelector((state) => state.Project);
  const dispatch = useAppDispatch();
  const { projectId } = useParams();
  const [openInviteModal, setOpenInviteModal] = useState(false);

  useEffect(() => {
    if (!projectId) return;
    const fetchProjectMembers = async () => {
      try {
        await dispatch(getProjectMembers({ projectId }));

        // if (getProjectMembers.fulfilled.match(result)) {
        //   toast.success('Members loaded successfully');
        // }
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    };

    fetchProjectMembers();
  }, [projectId, dispatch]);

  return (
    <div className="w-full px-5">
      <BreadCrumb
        items={[
          { label: 'PROJECTS', href: '/project' },
          { label: 'PROJECT Name', href: '/project' },
          { label: 'Members' },
        ]}
      />

      <section className="max-sm:hidden flex justify-between items-center mt-7">
        <h1 className="text-4xl font-semibold text-slate-dark">
          Project Members
        </h1>

        <button
          onClick={() => setOpenInviteModal(true)}
          className="flex items-center gap-2 bg-primary w-45 h-11 justify-center text-white"
        >
          <img src={inviteIcon} />
          <span className="font-bold">Invite Member</span>
        </button>
      </section>

      <table className="mt-16 w-full max-w-197.25 bg-slate-lighter/30 border rounded-lg overflow-hidden mx-auto">
        <thead className="text-left">
          <tr>
            <th className="p-4 text-sm font-semibold text-gray-600">MEMBER</th>
            <th className="p-4 text-sm font-semibold text-gray-600">ROLE</th>
            <th className="p-4 text-sm font-semibold text-gray-600">ACTIONS</th>
          </tr>
        </thead>

        <tbody className="bg-white">
          {loading ? (
            Array.from({ length: members.length }).map((_, i) => (
              <MemberSkeleton key={i} />
            ))
          ) : (
            <>
              {members?.map((el) => {
                return (
                  <tr
                    key={el?.member_id || el?.user_id}
                    className="hover:bg-gray-50 transition"
                  >
                    {/* MEMBER */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#0052CC] flex items-center justify-center text-white font-bold">
                          {getInitials(el.metadata.name)}
                        </div>

                        {/* info */}
                        <div className="flex flex-col">
                          <h2 className="font-semibold text-gray-900">
                            {el.metadata.name}
                          </h2>
                          <p className="text-sm text-gray-500">{el.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* ROLE */}
                    <td className="p-4 align-middle">
                      <span className="bg-primary w-17 h-5 p-1 rounded-2xl px-7 text-white">
                        {el.role}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="p-4 align-middle">
                      <button className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-md hover:bg-red-200">
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </>
          )}
        </tbody>
      </table>
      {openInviteModal ? (
        <InviteMemberModal setOpenInviteModal={setOpenInviteModal} />
      ) : (
        ''
      )}
    </div>
  );
}
