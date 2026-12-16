exports.resolve = async ({core}) => {
  core.setOutput('action', 'continue');
  core.setOutput('download_results', 'true');
  console.log('TRUSTED-RESOLVE');
};

exports.post = async () => {
  console.log('TRUSTED-POST');
};